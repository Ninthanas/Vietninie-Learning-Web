from pydantic import BaseModel, Field


class GrammarExample(BaseModel):
    vi: str
    zh: str


class GrammarCheckResponse(BaseModel):
    is_natural: bool
    corrected: str
    issue_summary: str
    explanation_zh: str
    examples: list[GrammarExample] = Field(default_factory=list)
    source: str = "ai"


class ConversationResponse(BaseModel):
    reply_vi: str
    reply_zh: str
    gentle_correction: str | None = None
    feedback_summary: str | None = None
    source: str = "ai"
