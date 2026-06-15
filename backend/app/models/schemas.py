from pydantic import BaseModel
from typing import Optional

class SummarizeRequest(BaseModel):
    style: Optional[str] = "concise"
    language: Optional[str] = "English"

class SummarizeResponse(BaseModel):
    filename: str
    summary: str
    page_count: int
    word_count: int
    chunks_processed: int
    model_used: str