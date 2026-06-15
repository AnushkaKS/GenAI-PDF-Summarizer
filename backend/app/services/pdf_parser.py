import pdfplumber
import io
from app.utils.helpers import clean_text

def parse_pdf(file_bytes: bytes) -> dict:
    """Extract text and metadata from a PDF file."""
    text_pages = []

    with pdfplumber.open(io.BytesIO(file_bytes)) as pdf:
        page_count = len(pdf.pages)
        for page in pdf.pages:
            page_text = page.extract_text()
            if page_text:
                text_pages.append(page_text)

    full_text = "\n\n".join(text_pages)
    full_text = clean_text(full_text)

    return {
        "text": full_text,
        "page_count": page_count,
    }