import google.generativeai as genai
from app.config.settings import settings

genai.configure(api_key=settings.gemini_api_key)

model = genai.GenerativeModel(settings.model_name)

def call_llm(prompt: str, system: str = ""):
    full_prompt = f"{system}\n\n{prompt}"

    response = model.generate_content(full_prompt)

    return response.text