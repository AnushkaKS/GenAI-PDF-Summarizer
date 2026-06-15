import tiktoken

def count_tokens(text: str) -> int:
    """Count the number of tokens in a string using cl100k encoding."""
    enc = tiktoken.get_encoding("cl100k_base")
    return len(enc.encode(text))