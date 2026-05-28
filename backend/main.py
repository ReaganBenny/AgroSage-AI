import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

from app.routers import weather, farm, ai

load_dotenv()

app = FastAPI(
    title="AgroSage AI API",
    description="Smart Farming Platform for Tamil Nadu Farmers",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:4173", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(weather.router, tags=["Weather"])
app.include_router(farm.router, tags=["Farm Intelligence"])
app.include_router(ai.router, tags=["AI Services"])


@app.get("/", tags=["Health"])
async def root():
    return {
        "status": "online",
        "name": "AgroSage AI API",
        "version": "1.0.0",
        "endpoints": [
            "GET  /weather",
            "GET  /farm-insights",
            "GET  /irrigation-advice",
            "GET  /nearby-services",
            "POST /analyze-crop",
            "POST /chatbot",
        ],
    }


@app.get("/health", tags=["Health"])
async def health():
    return {"status": "healthy", "gemini": bool(os.getenv("GEMINI_API_KEY"))}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
