import tiktoken

def chunk_text(text: str, chunk_size: int = 3000) -> list[str]:
    """Split text into token-sized chunks that fit within the LLM context window."""
    enc = tiktoken.get_encoding("cl100k_base")
    tokens = enc.encode(text)

    chunks = []
    for i in range(0, len(tokens), chunk_size):
        chunk_tokens = tokens[i : i + chunk_size]
        chunk = enc.decode(chunk_tokens)
        chunks.append(chunk)

    return chunks