from app.services.llm_service import call_llm
from app.utils.text_chunker import chunk_text
from app.config.settings import settings

STYLE_INSTRUCTIONS = {
    "concise":  "Write a concise summary in 3-5 sentences capturing only the key points.",
    "detailed": "Write a detailed summary covering all major topics, arguments, and conclusions.",
    "bullets":  "Summarize as a bullet point list. Each bullet should be one clear, short idea.",
}

def summarize_pdf(text: str, style: str = "concise", language: str = "English") -> dict:
    """
    Summarize full PDF text. Uses map-reduce if document is too large for one call.
    Returns final summary string and chunk count.
    """
    style_instruction = STYLE_INSTRUCTIONS.get(style, STYLE_INSTRUCTIONS["concise"])
    chunks = chunk_text(text, chunk_size=settings.chunk_size)

    # Single chunk — summarize directly
    if len(chunks) == 1:
        system = f"You are an expert document summarizer. Always respond in {language}."
        prompt = f"""{style_instruction}

Document content:
\"\"\"
{chunks[0]}
\"\"\"

Provide your summary:"""
        summary = call_llm(prompt, system)
        return {"summary": summary, "chunks_processed": 1}

    # Multiple chunks — summarize each section, then merge
    chunk_summaries = []
    for i, chunk in enumerate(chunks):
        system = f"You are an expert document summarizer. Always respond in {language}."
        prompt = f"""This is part {i+1} of {len(chunks)} of a larger document.
Summarize the key points from this section only:

\"\"\"
{chunk}
\"\"\"

Section summary:"""
        chunk_summary = call_llm(prompt, system)
        chunk_summaries.append(f"[Section {i+1}]\n{chunk_summary}")

    # Final merge pass
    combined = "\n\n".join(chunk_summaries)
    merge_prompt = f"""{style_instruction}

Below are summaries of each section of a document.
Combine them into one single cohesive summary:

{combined}

Final summary:"""
    final_summary = call_llm(merge_prompt)

    return {"summary": final_summary, "chunks_processed": len(chunks)}