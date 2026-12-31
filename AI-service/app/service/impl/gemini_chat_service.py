import logging

from google import genai
from google.genai import errors as genai_errors
from google.genai import types

from app.config.settings import Settings
from app.dto.request.chat_request import ChatRequest
from app.dto.response.chat_response import ChatResponse
from app.enums import Role
from app.exception.errors import ChatUnavailableError
from app.prompt.system_prompt import build_system_prompt
from app.service.chat_service import ChatService
from app.util.text import strip_markdown

log = logging.getLogger("vietninie.chat")
_RETRYABLE_CODES = {404, 429, 500, 503}


class GeminiChatService(ChatService):
    def __init__(self, settings: Settings):
        self._settings = settings
        self._client = (
            genai.Client(
                api_key=settings.gemini_api_key,
                http_options=types.HttpOptions(api_version="v1beta"),
            )
            if settings.gemini_api_key
            else None
        )

    @property
    def configured(self) -> bool:
        return self._client is not None

    async def chat(self, request: ChatRequest) -> ChatResponse:
        if self._client is None:
            raise ChatUnavailableError("Chưa cấu hình GEMINI_API_KEY cho AI service.")

        history = request.history[-self._settings.max_history_turns :]
        contents = [
            types.Content(
                role="user" if m.role == Role.USER else "model",
                parts=[types.Part.from_text(text=m.content)],
            )
            for m in history
        ]
        contents.append(types.Content(role="user", parts=[types.Part.from_text(text=request.message)]))

        system_prompt = build_system_prompt(request.language, request.level, request.direction)
        last_exc: genai_errors.APIError | None = None

        for model_name in self._settings.model_candidates:
            try:
                response = await self._call_with_fallbacks(model_name, contents, system_prompt)
                text = strip_markdown(response.text or "")
                if not text:
                    raise ChatUnavailableError("Gemini không trả về nội dung (có thể bị bộ lọc an toàn chặn).", 502)
                return ChatResponse(reply=text, model=model_name)
            except genai_errors.APIError as exc:
                last_exc = exc
                log.warning("Gemini model=%s error %s: %s", model_name, exc.code, exc.message)
                if exc.code in _RETRYABLE_CODES:
                    continue
                if exc.code in (400, 401, 403):
                    raise ChatUnavailableError(f"Gemini từ chối yêu cầu ({exc.code}): {exc.message}", 502) from exc
                raise ChatUnavailableError("Không gọi được Gemini, vui lòng thử lại.", 502) from exc

        if last_exc is not None:
            if last_exc.code == 429:
                raise ChatUnavailableError("Gemini đang quá tải/hết hạn mức, vui lòng thử lại sau.", 429) from last_exc
            if last_exc.code == 404:
                raise ChatUnavailableError(
                    f"Không tìm thấy model khả dụng ({', '.join(self._settings.model_candidates)}).", 502
                ) from last_exc
        raise ChatUnavailableError("Không gọi được Gemini, vui lòng thử lại.", 502)

    async def _call_with_fallbacks(self, model_name: str, contents, system_prompt: str):
        use_thinking_off = "2.5" in model_name
        try:
            return await self._generate(model_name, contents, system_prompt, use_thinking_off)
        except genai_errors.APIError as exc:
            msg = (exc.message or "").lower()
            # Some fallback models reject thinking_config
            if use_thinking_off and exc.code == 400 and "thinking" in msg:
                return await self._generate(model_name, contents, system_prompt, False)
            # Some models (e.g. Gemma) reject system_instruction: inline into first user turn
            if exc.code == 400 and "instruction" in msg:
                inlined = list(contents)
                first = inlined[0]
                inlined[0] = types.Content(
                    role="user",
                    parts=[types.Part.from_text(text=f"{system_prompt}\n\n---\n{first.parts[0].text}")],
                )
                return await self._generate(model_name, inlined, None, False)
            raise

    async def _generate(self, model_name: str, contents, system_prompt: str | None, disable_thinking: bool):
        cfg_kwargs: dict = {
            "system_instruction": system_prompt,
            "temperature": 0.65,
            "max_output_tokens": 1024,
        }
        if disable_thinking:
            cfg_kwargs["thinking_config"] = types.ThinkingConfig(thinking_budget=0)
        return await self._client.aio.models.generate_content(
            model=model_name,
            contents=contents,
            config=types.GenerateContentConfig(**cfg_kwargs),
        )
