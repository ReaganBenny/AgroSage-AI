from fastapi import APIRouter, Query
from app.utils.mock_data import MOCK_FARM_INSIGHTS, MOCK_NEARBY_SERVICES, MOCK_IRRIGATION

router = APIRouter()


@router.get("/farm-insights")
async def get_farm_insights(lat: float = Query(11.0168), lon: float = Query(76.9558)):
    return MOCK_FARM_INSIGHTS


@router.get("/nearby-services")
async def get_nearby_services(lat: float = Query(11.0168), lon: float = Query(76.9558)):
    return MOCK_NEARBY_SERVICES


@router.get("/irrigation-advice")
async def get_irrigation_advice(
    cropType: str = Query("Paddy"),
    temperature: float = Query(32),
    humidity: float = Query(68),
    rainfall: float = Query(12),
):
    advice = dict(MOCK_IRRIGATION)
    advice["cropType"] = cropType

    if cropType == "Sugarcane":
        advice["waterNeeded"] = 65
        advice["optimalMoisture"] = 85
        advice["recommendation"] = (
            f"Sugarcane requires more water than paddy. "
            f"Apply 65mm with current humidity at {humidity}%. "
            f"Maintain field capacity consistently."
        )
    elif cropType == "Cotton":
        advice["waterNeeded"] = 30
        advice["optimalMoisture"] = 60
        advice["recommendation"] = (
            f"Cotton is drought-tolerant. Apply 30mm only when soil moisture drops below 50%. "
            f"Avoid over-irrigation — reduces fiber quality."
        )
    elif cropType == "Groundnut":
        advice["waterNeeded"] = 25
        advice["optimalMoisture"] = 55
        advice["recommendation"] = (
            "Groundnut needs moderate irrigation. Critical stages: flowering and pegging. "
            "Avoid waterlogging — causes pod rot."
        )

    return advice
