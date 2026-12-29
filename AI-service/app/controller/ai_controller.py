from functools import lru_cache

from fastapi import APIRouter, Depends

from app.config.settings import get_settings
from app.dto.request.ai_request import ConversationRequest, GrammarCheckRequest
from app.dto.response.ai_response import ConversationResponse, GrammarCheckResponse
from app.service.impl.gemini_ai_service import GeminiAiToolsService

router = APIRouter(prefix="/api/ai", tags=["ai-tools"])


@lru_cache
def get_ai_tools_service() -> GeminiAiToolsService:
    return GeminiAiToolsService(get_settings())


@router.post("/grammar-check", response_model=GrammarCheckResponse)
async def grammar_check(
    request: GrammarCheckRequest,
    service: GeminiAiToolsService = Depends(get_ai_tools_service),
) -> GrammarCheckResponse:
    return await service.check_grammar(request)


@router.post("/conversation", response_model=ConversationResponse)
async def conversation(
    request: ConversationRequest,
    service: GeminiAiToolsService = Depends(get_ai_tools_service),
) -> ConversationResponse:
    return await service.conversation_turn(request)
