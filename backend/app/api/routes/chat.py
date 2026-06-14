from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

router = APIRouter()

class ChatRequest(BaseModel):
    query: str
    document_ids: list[str] | None = None
    session_id: str | None = None

class ChatResponse(BaseModel):
    answer: str
    sources: list[dict] | None = None

@router.post("/", response_model=ChatResponse)
async def chat(request: ChatRequest):
    # TODO: Implement RAG pipeline logic
    # 1. Retrieve context based on query and document_ids
    # 2. Generate response using LLM
    # 3. Return answer and sources
    return ChatResponse(
        answer=f"You asked: '{request.query}'. This is a placeholder response.",
        sources=[]
    )
