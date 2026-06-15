from fastapi import APIRouter, UploadFile, File, HTTPException, Form
from app.services.pdf_parser import parse_pdf
from app.services.summarizer import summarize_pdf
from app.models.schemas import SummarizeResponse
from app.utils.helpers import count_words
from app.config.settings import settings
from typing import Optional

router = APIRouter()

@router.post("/summarize", response_model=SummarizeResponse)
async def summarize(
    file: UploadFile = File(...),
    style: Optional[str] = Form("concise"),
    language: Optional[str] = Form("English"),
):
    if not file.filename.endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files are supported.")

    file_bytes = await file.read()

    if len(file_bytes) > 20 * 1024 * 1024:
        raise HTTPException(status_code=400, detail="File too large. Max size is 20 MB.")

    parsed = parse_pdf(file_bytes)

    if not parsed["text"]:
        raise HTTPException(
            status_code=422,
            detail="Could not extract text. The PDF may be scanned/image-based."
        )

    result = summarize_pdf(parsed["text"], style=style, language=language)

    return SummarizeResponse(
        filename=file.filename,
        summary=result["summary"],
        page_count=parsed["page_count"],
        word_count=count_words(parsed["text"]),
        chunks_processed=result["chunks_processed"],
        model_used=settings.model_name,
    )

@router.get("/health")
def health():
    return {"status": "ok"}