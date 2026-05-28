from pydantic import BaseModel
from typing import Optional, List

class WeatherResponse(BaseModel):
    location: str
    temperature: float
    humidity: float
    rainfall: float
    windSpeed: float
    condition: str
    icon: str
    forecast: List[dict]

class FarmInsightsResponse(BaseModel):
    cropHealth: int
    soilMoisture: int
    droughtRisk: str
    pestRisk: str
    irrigationStatus: str
    nextIrrigation: str
    yieldPrediction: str
    recommendedCrops: List[str]

class DiseaseAnalysisResponse(BaseModel):
    name: str
    crop: str
    confidence: int
    severity: str
    description: str
    treatment: str
    pesticide: str
    waterAdvice: str
    prevention: str
    color: str

class IrrigationResponse(BaseModel):
    cropType: str
    waterNeeded: int
    currentMoisture: int
    optimalMoisture: int
    nextSchedule: str
    weeklyUsage: List[int]
    recommendation: str
    schedule: List[dict]

class ChatRequest(BaseModel):
    message: str
    language: Optional[str] = "ta"

class ChatResponse(BaseModel):
    text: str
    translation: Optional[str]
    confidence: float
