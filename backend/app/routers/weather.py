import os
import httpx
from fastapi import APIRouter, Query

from app.utils.mock_data import MOCK_WEATHER

router = APIRouter()
OWM_KEY = os.getenv("OPENWEATHERMAP_API_KEY", "")


@router.get("/weather")
async def get_weather(lat: float = Query(11.0168), lon: float = Query(76.9558)):
    if OWM_KEY:
        try:
            async with httpx.AsyncClient(timeout=10) as client:
                resp = await client.get(
                    "https://api.openweathermap.org/data/2.5/weather",
                    params={"lat": lat, "lon": lon, "appid": OWM_KEY, "units": "metric"},
                )
                resp.raise_for_status()
                d = resp.json()

                forecast_resp = await client.get(
                    "https://api.openweathermap.org/data/2.5/forecast",
                    params={"lat": lat, "lon": lon, "appid": OWM_KEY, "units": "metric", "cnt": 7},
                )
                forecast_resp.raise_for_status()
                forecast_data = forecast_resp.json()

                days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
                forecast = [
                    {
                        "day": days[i % 7],
                        "temp": round(item["main"]["temp"]),
                        "rain": round(item.get("rain", {}).get("3h", 0), 1),
                        "icon": "🌧️" if item.get("rain") else "☀️",
                    }
                    for i, item in enumerate(forecast_data.get("list", [])[:7])
                ]

                return {
                    "location": d["name"] + ", Tamil Nadu",
                    "temperature": round(d["main"]["temp"]),
                    "humidity": d["main"]["humidity"],
                    "rainfall": round(d.get("rain", {}).get("1h", 0), 1),
                    "windSpeed": round(d["wind"]["speed"] * 3.6),
                    "condition": d["weather"][0]["description"].title(),
                    "icon": "⛅",
                    "forecast": forecast,
                }
        except Exception:
            pass
    return MOCK_WEATHER
