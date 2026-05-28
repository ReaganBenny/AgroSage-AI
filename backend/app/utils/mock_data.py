import random

MOCK_WEATHER = {
    "location": "Coimbatore, Tamil Nadu",
    "temperature": 32,
    "humidity": 68,
    "rainfall": 12,
    "windSpeed": 14,
    "condition": "Partly Cloudy",
    "icon": "⛅",
    "forecast": [
        {"day": "Mon", "temp": 32, "rain": 5, "icon": "⛅"},
        {"day": "Tue", "temp": 34, "rain": 0, "icon": "☀️"},
        {"day": "Wed", "temp": 30, "rain": 18, "icon": "🌧️"},
        {"day": "Thu", "temp": 28, "rain": 25, "icon": "⛈️"},
        {"day": "Fri", "temp": 33, "rain": 3, "icon": "🌤️"},
        {"day": "Sat", "temp": 35, "rain": 0, "icon": "☀️"},
        {"day": "Sun", "temp": 31, "rain": 8, "icon": "🌦️"},
    ],
}

MOCK_FARM_INSIGHTS = {
    "cropHealth": 82,
    "soilMoisture": 61,
    "droughtRisk": "Low",
    "pestRisk": "Medium",
    "irrigationStatus": "On Schedule",
    "nextIrrigation": "Tomorrow 6:00 AM",
    "yieldPrediction": "4.2 tonnes/acre",
    "recommendedCrops": ["Paddy", "Sugarcane", "Cotton", "Groundnut"],
}

MOCK_IRRIGATION = {
    "cropType": "Paddy",
    "waterNeeded": 45,
    "currentMoisture": 61,
    "optimalMoisture": 75,
    "nextSchedule": "Tomorrow 06:00 AM",
    "weeklyUsage": [32, 28, 45, 38, 41, 29, 35],
    "recommendation": (
        "Irrigate 45mm tomorrow morning. Current soil moisture at 61% — "
        "below optimal of 75% for paddy. Light rain forecast on Wednesday may "
        "reduce Thursday irrigation by 30%."
    ),
    "schedule": [
        {"day": "Mon", "amount": 0, "status": "done"},
        {"day": "Tue", "amount": 45, "status": "upcoming"},
        {"day": "Wed", "amount": 20, "status": "rain-adjusted"},
        {"day": "Thu", "amount": 15, "status": "planned"},
        {"day": "Fri", "amount": 40, "status": "planned"},
        {"day": "Sat", "amount": 0, "status": "rest"},
        {"day": "Sun", "amount": 30, "status": "planned"},
    ],
}

MOCK_DISEASES = [
    {
        "name": "Rice Blast",
        "crop": "Paddy",
        "confidence": 94,
        "severity": "High",
        "description": "Magnaporthe oryzae fungal infection causing diamond-shaped lesions on leaves.",
        "treatment": "Apply Tricyclazole 75% WP at 0.6g/litre. Remove infected leaves immediately.",
        "pesticide": "Tricyclazole 75% WP (Beam / Baan)",
        "waterAdvice": "Reduce standing water to 2-3 cm. Avoid leaf wetness.",
        "prevention": "Use resistant varieties, balanced nitrogen application, crop rotation.",
        "color": "red",
    },
    {
        "name": "Bacterial Leaf Blight",
        "crop": "Paddy",
        "confidence": 87,
        "severity": "Medium",
        "description": "Xanthomonas oryzae pv. oryzae causing water-soaked lesions along leaf margins.",
        "treatment": "Spray Copper oxychloride 50% WP at 3g/litre. Avoid waterlogging.",
        "pesticide": "Copper Oxychloride 50% WP",
        "waterAdvice": "Maintain proper drainage. Do not irrigate during infection spread.",
        "prevention": "Use certified seeds, avoid excess nitrogen, maintain field hygiene.",
        "color": "yellow",
    },
]

MOCK_NEARBY_SERVICES = [
    {"type": "Fertilizer Store", "name": "Rajan Agro Center", "distance": "2.3 km", "rating": 4.5},
    {"type": "Market", "name": "Coimbatore APMC Yard", "distance": "5.1 km", "rating": 4.2},
    {"type": "Water Source", "name": "Bhavani Canal Outlet", "distance": "1.8 km", "rating": None},
    {"type": "Agricultural Office", "name": "Block Agriculture Office", "distance": "3.7 km", "rating": 4.0},
]

CHAT_RESPONSES = [
    {
        "text": "நாளை மழை வரும் வாய்ப்பு 65% உள்ளது. காலை 6 மணிக்கு நீர்ப்பாசனம் செய்யுங்கள்.",
        "translation": "There is a 65% chance of rain tomorrow. Irrigate at 6 AM if no rain.",
        "confidence": 0.89,
    },
    {
        "text": "நெல் பயிருக்கு யூரியா 25 கிலோ/ஏக்கர் தூவல் நிலையில் போடுங்கள்.",
        "translation": "Apply 25kg urea per acre for paddy at tillering stage.",
        "confidence": 0.92,
    },
    {
        "text": "மண் ஈரப்பதம் 61% உள்ளது. உகந்த அளவு 75%. 18 மணி நேரத்தில் நீர்ப்பாசனம் திட்டமிடுங்கள்.",
        "translation": "Soil moisture is 61%. Optimal is 75%. Plan irrigation in 18 hours.",
        "confidence": 0.95,
    },
    {
        "text": "பூச்சிக்கொல்லி தெளிக்க நாளை காலை 6–9 மணி சரியான நேரம். காற்று குறைவாக உள்ளது.",
        "translation": "Tomorrow morning 6–9 AM is ideal for pesticide spray. Wind speed is low.",
        "confidence": 0.87,
    },
    {
        "text": "PM-KISAN திட்டத்தில் ஆண்டுக்கு ₹6,000 கிடைக்கும். உங்கள் அருகில் உள்ள வேளாண் அலுவலகத்தில் விண்ணப்பிக்கலாம்.",
        "translation": "You can get ₹6,000/year under PM-KISAN. Apply at your nearest agriculture office.",
        "confidence": 0.91,
    },
]


def get_mock_disease():
    return random.choice(MOCK_DISEASES)


def get_mock_chat_response(message: str):
    lower = message.lower()
    if any(w in lower for w in ["rain", "மழை", "weather", "வானிலை"]):
        return CHAT_RESPONSES[0]
    if any(w in lower for w in ["fertilizer", "urea", "உரம்"]):
        return CHAT_RESPONSES[1]
    if any(w in lower for w in ["water", "irrigation", "தண்ணீர்", "நீர்"]):
        return CHAT_RESPONSES[2]
    if any(w in lower for w in ["pesticide", "spray", "பூச்சி"]):
        return CHAT_RESPONSES[3]
    if any(w in lower for w in ["scheme", "subsidy", "திட்டம்", "மானியம்"]):
        return CHAT_RESPONSES[4]
    return random.choice(CHAT_RESPONSES)
