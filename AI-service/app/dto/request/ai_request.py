from pydantic import BaseModel, Field

from app.dto.request.chat_request import ChatMessage
from app.enums import Language


class GrammarCheckRequest(BaseModel):
    sentence: str = Field(min_length=1, max_length=500)
    level: str = Field(default="A1", max_length=20)
    language: Language = Language.ZH


class ConversationRequest(BaseModel):
    topic: str = Field(min_length=1, max_length=80)
    message: str = Field(default="", max_length=600)
    history: list[ChatMessage] = Field(default_factory=list, max_length=30)
    level: str = Field(default="A1", max_length=20)
    finish: bool = False
    language: Language = Language.ZH
