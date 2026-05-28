import os
import base64
import httpx
from typing import Optional

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "")
GEMINI_BASE = "https://generativelanguage.googleapis.com/v1beta"


async def analyze_crop_image(image_bytes: bytes, mime_type: str = "image/jpeg") -> Optional[dict]:
    if not GEMINI_API_KEY:
        return None
    b64 = base64.b64encode(image_bytes).decode()
    prompt = """You are an expert agricultural plant pathologist. Analyze this crop leaf image and return ONLY valid JSON with these exact keys:
{
  "name": "disease name",
  "crop": "crop type",
  "confidence": 85,
  "severity": "High|Medium|Low",
  "description": "brief scientific description",
  "treatment": "treatment steps",
  "pesticide": "recommended pesticide",
  "waterAdvice": "water management advice",
  "prevention": "prevention measures",
  "color": "red|yellow|green"
}
If healthy, use name "Healthy Crop" with severity "Low" and confidence 96."""

    payload = {
        "contents": [{
            "parts": [
                {"text": prompt},
                {"inline_data": {"mime_type": mime_type, "data": b64}},
            ]
        }],
        "generationConfig": {"temperature": 0.1, "maxOutputTokens": 512},
    }
    try:
        async with httpx.AsyncClient(timeout=30) as client:
            resp = await client.post(
                f"{GEMINI_BASE}/models/gemini-1.5-flash:generateContent?key={GEMINI_API_KEY}",
                json=payload,
            )
            resp.raise_for_status()
            text = resp.json()["candidates"][0]["content"]["parts"][0]["text"]
            # Extract JSON from response
            import re, json
            match = re.search(r'\{.*\}', text, re.DOTALL)
            if match:
                return json.loads(match.group())
    except Exception:
        pass
    return None


async def chat_with_gemini(message: str, language: str = "ta") -> Optional[dict]:
    if not GEMINI_API_KEY:
        return None
    lang_name = "Tamil" if language == "ta" else "English"
    prompt = f"""You are AgroSage AI, an expert agricultural assistant for Tamil Nadu farmers.
The farmer asks: "{message}"
Language preference: {lang_name}

Respond in JSON with these exact keys:
{{
  "text": "response in {lang_name} (if Tamil, use Tamil script)",
  "translation": "English translation of the response",
  "confidence": 0.90
}}

Keep responses concise, practical, and agriculture-focused. Reference Tamil Nadu farming conditions."""

    payload = {
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {"temperature": 0.7, "maxOutputTokens": 300},
    }
    try:
        async with httpx.AsyncClient(timeout=20) as client:
            resp = await client.post(
                f"{GEMINI_BASE}/models/gemini-1.5-flash:generateContent?key={GEMINI_API_KEY}",
                json=payload,
            )
            resp.raise_for_status()
            text = resp.json()["candidates"][0]["content"]["parts"][0]["text"]
            import re, json
            match = re.search(r'\{.*\}', text, re.DOTALL)
            if match:
                return json.loads(match.group())
    except Exception:
        pass
    return None
