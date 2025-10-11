from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

class HealthResponse(BaseModel):
    status: str
    timestamp: datetime

class ModelInfo(BaseModel):
    name: str
    max_tokens: int

class ModelsResponse(BaseModel):
    models: List[ModelInfo]

class GenerateRequest(BaseModel):
    prompt: str
    model: str
    temperature: float = 0.7
    max_tokens: int = 150
    top_p: float = 0.9
    stream: bool = False

class GenerateResponse(BaseModel):
    completion: str
    tokens_used: int
    model: str
    status: str

class ErrorResponse(BaseModel):
    status: str
    message: str
    code: int

class HistoryItem(BaseModel):
    prompt: str
    completion: str
    timestamp: datetime

class HistoryRequest(BaseModel):
    user_id: str

class HistoryResponse(BaseModel):
    history: List[HistoryItem]

class UsageRequest(BaseModel):
    user_id: str

class UsageResponse(BaseModel):
    requests_made: int
    tokens_used: int
    last_request: datetime