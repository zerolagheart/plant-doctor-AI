import os
from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    PROJECT_NAME: str = "Plant Doctor AI"
    ENV: str = "development"
    API_V1_STR: str = "/api/v1"
    SECRET_KEY: str = "super-secret-plant-doctor-key-change-in-production"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 30  # 30 days
    
    # SQLite fallback by default for quick demo without Postgres install, configurable via .env
    DATABASE_URL: str = "sqlite+aiosqlite:///./plant_doctor.db"
    
    UPLOAD_DIR: str = "./uploads"
    USE_AI_MODEL: bool = True

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore"
    )

settings = Settings()

os.makedirs(settings.UPLOAD_DIR, exist_ok=True)
