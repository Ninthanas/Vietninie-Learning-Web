from functools import lru_cache
from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict

_ENV_FILE = Path(__file__).resolve().parents[2] / ".env"


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=_ENV_FILE, extra="ignore")

    gemini_api_key: str = ""
    gemini_model: str = "gemini-2.5-flash"
    fallback_models: str = "gemini-2.5-flash-lite,gemini-2.0-flash"
    port: int = 8000
    cors_origins: str = "http://localhost:5173,http://127.0.0.1:5173,http://localhost:3000"
    max_history_turns: int = 20

    @property
    def cors_origin_list(self) -> list[str]:
        return [o.strip() for o in self.cors_origins.split(",") if o.strip()]

    @property
    def model_candidates(self) -> list[str]:
        ordered = [self.gemini_model, *(m.strip() for m in self.fallback_models.split(","))]
        seen: set[str] = set()
        result: list[str] = []
        for m in ordered:
            if m and m not in seen:
                seen.add(m)
                result.append(m)
        return result


@lru_cache
def get_settings() -> Settings:
    return Settings()
