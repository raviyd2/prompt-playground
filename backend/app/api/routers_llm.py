from fastapi import APIRouter, HTTPException
from datetime import datetime
from app.model.request_response import (
    HealthResponse, ModelsResponse, GenerateRequest, 
    GenerateResponse, HistoryResponse, UsageResponse
)
from app.service.mistral_service import MistralService

router = APIRouter(prefix="/api", tags=["llm"])

# Initialize the Mistral service
mistral_service = MistralService()

@router.get("/health", response_model=HealthResponse)
async def health_check():
    """Health check endpoint"""
    return HealthResponse(
        status="ok",
        timestamp=datetime.utcnow()
    )

@router.get("/models", response_model=ModelsResponse)
async def list_models():
    """List available models"""
    try:
        models = mistral_service.list_models()
        return ModelsResponse(models=models)
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail="Failed to retrieve models"
        )

@router.post("/generate", response_model=GenerateResponse)
async def generate_completion(request: GenerateRequest):
    """Generate text completion"""
    try:
        # Validate model name
        available_models = mistral_service.list_models()
        model_names = [model.name for model in available_models]
        
        if request.model not in model_names:
            raise HTTPException(
                status_code=400,
                detail=f"Invalid model name. Available models: {', '.join(model_names)}"
            )
        
        # Generate completion
        response = mistral_service.generate_completion(request)
        return response
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail="Failed to generate completion"
        )

# Mock data for history and usage endpoints
mock_history = []
mock_usage = {
    "requests_made": 0,
    "tokens_used": 0,
    "last_request": None
}

@router.get("/history", response_model=HistoryResponse)
async def get_history():
    """Get prompt history for a user"""
    # In a real implementation, this would fetch from a database
    return HistoryResponse(history=mock_history)

@router.get("/usage", response_model=UsageResponse)
async def get_usage():
    """Get usage statistics for a user"""
    # In a real implementation, this would aggregate data from a database
    return UsageResponse(**mock_usage)