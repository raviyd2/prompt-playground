import os
from typing import Optional
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

class Settings:
    PROJECT_NAME: str = "LLM Playground"
    PROJECT_VERSION: str = "1.0.0"
    PROJECT_DESCRIPTION: str = "LLM API for the LLM project"
    
    # API Settings
    API_V1_STR: str = "/api"
    
    # Mistral API Settings
    MISTRAL_API_KEY: Optional[str] = os.getenv("MISTRAL_API_KEY")
    DEFAULT_MODEL: str = os.getenv("DEFAULT_MODEL", "mistral-7b-instruct")
    MAX_TOKENS: int = int(os.getenv("MAX_TOKENS", "512"))
    MISTRAL_BASE_URL: str = "https://api.mistral.ai/v1"
    
    # CORS Settings
    BACKEND_CORS_ORIGINS: list = [
        "http://localhost",
        "http://localhost:3000",
        "http://localhost:3001",
        "http://127.0.0.1:3000",
        "http://127.0.0.1:3001",
    ]

settings = Settings()