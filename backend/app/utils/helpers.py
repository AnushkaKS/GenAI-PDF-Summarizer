def count_words(text: str) -> int:
    """Return word count of a string."""
    return len(text.split())

def clean_text(text: str) -> str:
    """Strip excessive whitespace and blank lines from extracted PDF text."""
    lines = [line.strip() for line in text.splitlines() if line.strip()]
    return "\n".join(lines)