# AgroSage AI — Smart Farming Platform for Tamil Nadu

> AI-powered agricultural intelligence platform: disease detection, smart irrigation, Tamil voice assistant, and real-time farm maps.

## Quick Start

### Frontend
```bash
cd frontend
npm install
cp .env.example .env      # add your API keys
npm run dev               # http://localhost:5173
```

### Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env      # add your API keys
python main.py            # http://localhost:8000
```

## API Keys (all optional — app runs on mock data without them)

| Key | Source | Used For |
|-----|--------|---------|
| `VITE_GOOGLE_MAPS_API_KEY` | Google Cloud Console | Live Google Maps |
| `GEMINI_API_KEY` | Google AI Studio | Disease detection + chatbot |
| `OPENWEATHERMAP_API_KEY` | openweathermap.org | Live weather data |

## Modules

| # | Module | Route | Status |
|---|--------|-------|--------|
| 1 | Landing Page | `/` | ✅ |
| 2 | Farmer Dashboard | `/dashboard` | ✅ |
| 3 | Farm Map Intelligence | `/map` | ✅ |
| 4 | AI Disease Detection | `/disease` | ✅ |
| 5 | Smart Irrigation | `/irrigation` | ✅ |
| 6 | Tamil Voice Assistant | `/assistant` | ✅ |
| 7 | Government Schemes | `/schemes` | ✅ |
| 8 | Analytics | `/analytics` | ✅ |

## Backend API

```
GET  /                  — API info
GET  /health            — Health check
GET  /weather           — Weather data (lat, lon params)
GET  /farm-insights     — Farm intelligence
GET  /irrigation-advice — Irrigation recommendations
GET  /nearby-services   — Nearby stores/markets
POST /analyze-crop      — AI disease detection (multipart image)
POST /chatbot           — Tamil/English AI chat
```

## Tech Stack

**Frontend:** React 18 · Vite · TailwindCSS · Framer Motion · Recharts · Lucide Icons · React Router

**Backend:** FastAPI · Pydantic · httpx · Uvicorn

**AI:** Google Gemini 1.5 Flash (disease detection + chatbot)

**Maps:** Google Maps JavaScript API (with demo fallback)

**Weather:** OpenWeatherMap API (with mock fallback)

## Demo Mode

The app runs fully on **mock data** when API keys are not configured. All features remain interactive and demo-ready.
