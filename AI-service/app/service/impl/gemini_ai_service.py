import json
import logging
import re

from google import genai
from google.genai import errors as genai_errors
from google.genai import types

from app.config.settings import Settings
from app.dto.request.ai_request import ConversationRequest, GrammarCheckRequest
from app.dto.response.ai_response import ConversationResponse, GrammarCheckResponse, GrammarExample
from app.enums import Role
from app.exception.errors import ChatUnavailableError

log = logging.getLogger("vietninie.ai")

_GRAMMAR_SYSTEM = """You are a friendly Vietnamese tutor helping Chinese speakers learn everyday Vietnamese.
Analyze the user's Vietnamese sentence for grammar, word order, classifier, or natural collocation mistakes.
Keep explanations simple, encouraging, and practical—avoid heavy linguistic jargon.
Always return valid JSON matching:
{
  "is_natural": boolean,
  "corrected": "corrected natural Vietnamese sentence",
  "issue_summary": "short 1-sentence summary of the issue (or praise if natural) in simplified Chinese",
  "explanation_zh": "clear, simple explanation in simplified Chinese (2-3 sentences max)",
  "examples": [{"vi": "natural everyday Vietnamese example", "zh": "Chinese translation"}]
}
Provide 1 to 2 practical examples."""

_CONVO_SYSTEM = """You are a friendly Vietnamese conversation partner chatting with a Chinese learner.
Play the requested role naturally in everyday Vietnamese, matching the learner's level.
If the learner makes a Vietnamese mistake, gently correct it in simple Chinese without sounding strict.
Always return valid JSON matching:
{
  "reply_vi": "natural Vietnamese reply continuing the conversation (1-2 short sentences)",
  "reply_zh": "natural simplified Chinese translation of reply_vi",
  "gentle_correction": "optional short gentle tip in simplified Chinese if the learner made a mistake, otherwise null",
  "feedback_summary": "if finish=true, an encouraging 2-3 sentence summary of their performance and 1-2 takeaways in simplified Chinese; otherwise null"
}"""


def _parse_json(raw: str) -> dict:
    cleaned = raw.strip()
    match = re.search(r"\{.*\}", cleaned, re.DOTALL)
    if match:
        cleaned = match.group(0)
    return json.loads(cleaned)


class GeminiAiToolsService:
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

    async def _call_json(self, system_prompt: str, user_prompt: str) -> dict:
        if self._client is None:
            raise ChatUnavailableError("Chưa cấu hình GEMINI_API_KEY cho AI service.")
        try:
            cfg_kwargs = {
                "system_instruction": system_prompt,
                "temperature": 0.4,
                "max_output_tokens": 700,
                "response_mime_type": "application/json",
            }
            if "2.5" in self._settings.gemini_model:
                cfg_kwargs["thinking_config"] = types.ThinkingConfig(thinking_budget=0)
            response = await self._client.aio.models.generate_content(
                model=self._settings.gemini_model,
                contents=[types.Content(role="user", parts=[types.Part.from_text(text=user_prompt)])],
                config=types.GenerateContentConfig(**cfg_kwargs),
            )
        except genai_errors.APIError as exc:
            log.warning("Gemini AI tool error %s: %s", exc.code, exc.message)
            raise ChatUnavailableError("AI service tạm bận, vui lòng thử lại.", 502) from exc

        try:
            return _parse_json(response.text or "{}")
        except json.JSONDecodeError as exc:
            log.warning("Invalid JSON from Gemini: %s", response.text)
            raise ChatUnavailableError("AI trả về dữ liệu chưa hợp lệ.", 502) from exc

    async def check_grammar(self, req: GrammarCheckRequest) -> GrammarCheckResponse:
        lang_val = str(getattr(req.language, "value", req.language) or "zh").lower()
        is_vi = lang_val == "vi"
        lang_instruction = (
            "Write `issue_summary` and `explanation_zh` in natural, friendly Vietnamese."
            if is_vi
            else "Write `issue_summary` and `explanation_zh` in simple, encouraging simplified Chinese."
        )
        prompt = (
            f"Learner level: {req.level}\n"
            f"Explanation language requirement: {lang_instruction}\n"
            f"Vietnamese sentence to check: {req.sentence}"
        )
        data = await self._call_json(_GRAMMAR_SYSTEM, prompt)
        examples = [
            GrammarExample(vi=str(e.get("vi", "")), zh=str(e.get("zh", "")))
            for e in (data.get("examples") or [])[:2]
            if isinstance(e, dict) and e.get("vi")
        ]
        return GrammarCheckResponse(
            is_natural=bool(data.get("is_natural", False)),
            corrected=str(data.get("corrected") or req.sentence),
            issue_summary=str(data.get("issue_summary") or ""),
            explanation_zh=str(data.get("explanation_zh") or ""),
            examples=examples,
            source="ai",
        )

    async def conversation_turn(self, req: ConversationRequest) -> ConversationResponse:
        history_lines = "\n".join(
            f"{'Partner' if m.role == Role.ASSISTANT else 'Learner'}: {m.content}"
            for m in req.history[-10:]
        )
        prompt = (
            f"Topic: {req.topic}\n"
            f"Learner level: {req.level}\n"
            f"Finish conversation: {str(req.finish).lower()}\n"
            f"History:\n{history_lines or '(start of conversation)'}\n"
            f"Latest learner message: {req.message or '(learner wants you to start the conversation)'}"
        )
        data = await self._call_json(_CONVO_SYSTEM, prompt)
        return ConversationResponse(
            reply_vi=str(data.get("reply_vi") or "Chào bạn! Hôm nay bạn thế nào?"),
            reply_zh=str(data.get("reply_zh") or "你好！你今天怎么样？"),
            gentle_correction=data.get("gentle_correction") or None,
            feedback_summary=data.get("feedback_summary") or None,
            source="ai",
        )
