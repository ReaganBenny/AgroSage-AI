export const mockWeather = {
  location: "Coimbatore, Tamil Nadu",
  temperature: 32,
  humidity: 68,
  rainfall: 12,
  windSpeed: 14,
  condition: "Partly Cloudy",
  icon: "⛅",
  forecast: [
    { day: "Mon", temp: 32, rain: 5, icon: "⛅" },
    { day: "Tue", temp: 34, rain: 0, icon: "☀️" },
    { day: "Wed", temp: 30, rain: 18, icon: "🌧️" },
    { day: "Thu", temp: 28, rain: 25, icon: "⛈️" },
    { day: "Fri", temp: 33, rain: 3, icon: "🌤️" },
    { day: "Sat", temp: 35, rain: 0, icon: "☀️" },
    { day: "Sun", temp: 31, rain: 8, icon: "🌦️" },
  ],
}

export const mockFarmInsights = {
  cropHealth: 82,
  soilMoisture: 61,
  droughtRisk: "Low",
  pestRisk: "Medium",
  irrigationStatus: "On Schedule",
  nextIrrigation: "Tomorrow 6:00 AM",
  yieldPrediction: "4.2 tonnes/acre",
  recommendedCrops: ["Paddy", "Sugarcane", "Cotton", "Groundnut"],
}

export const mockIrrigation = {
  cropType: "Paddy",
  waterNeeded: 45,
  currentMoisture: 61,
  optimalMoisture: 75,
  nextSchedule: "Tomorrow 06:00 AM",
  weeklyUsage: [32, 28, 45, 38, 41, 29, 35],
  recommendation:
    "Irrigate 45mm tomorrow morning. Current soil moisture at 61% — below optimal of 75% for paddy. Light rain forecast on Wednesday may reduce Thursday irrigation by 30%.",
  schedule: [
    { day: "Mon", amount: 0, status: "done" },
    { day: "Tue", amount: 45, status: "upcoming" },
    { day: "Wed", amount: 20, status: "rain-adjusted" },
    { day: "Thu", amount: 15, status: "planned" },
    { day: "Fri", amount: 40, status: "planned" },
    { day: "Sat", amount: 0, status: "rest" },
    { day: "Sun", amount: 30, status: "planned" },
  ],
}

export const mockDiseases = [
  {
    name: "Rice Blast",
    crop: "Paddy",
    confidence: 94,
    severity: "High",
    description: "Magnaporthe oryzae fungal infection causing diamond-shaped lesions on leaves.",
    treatment: "Apply Tricyclazole 75% WP at 0.6g/litre. Remove infected leaves immediately.",
    pesticide: "Tricyclazole 75% WP (Beam / Baan)",
    waterAdvice: "Reduce standing water to 2-3 cm. Avoid leaf wetness.",
    prevention: "Use resistant varieties, balanced nitrogen application, crop rotation.",
    color: "red",
  },
  {
    name: "Bacterial Leaf Blight",
    crop: "Paddy",
    confidence: 87,
    severity: "Medium",
    description: "Xanthomonas oryzae pv. oryzae causing water-soaked lesions along leaf margins.",
    treatment: "Spray Copper oxychloride 50% WP at 3g/litre. Avoid waterlogging.",
    pesticide: "Copper Oxychloride 50% WP",
    waterAdvice: "Maintain proper drainage. Do not irrigate during infection spread.",
    prevention: "Use certified seeds, avoid excess nitrogen, maintain field hygiene.",
    color: "yellow",
  },
]

export const mockSchemes = [
  {
    id: 1,
    name: "PM-KISAN Samman Nidhi",
    category: "Income Support",
    benefit: "₹6,000/year",
    eligibility: "All landholding farmers",
    district: "All Districts",
    status: "Active",
    deadline: "Ongoing",
    description: "Direct income support of ₹6000 per year in 3 instalments to farmer families.",
    color: "green",
  },
  {
    id: 2,
    name: "Pradhan Mantri Fasal Bima Yojana",
    category: "Crop Insurance",
    benefit: "Up to ₹2 Lakh",
    eligibility: "All farmers growing notified crops",
    district: "All Districts",
    status: "Active",
    deadline: "Before sowing season",
    description: "Comprehensive crop insurance covering yield losses due to natural calamities.",
    color: "blue",
  },
  {
    id: 3,
    name: "TN Micro Irrigation Scheme",
    category: "Irrigation Support",
    benefit: "55-75% subsidy",
    eligibility: "Small & marginal farmers",
    district: "Coimbatore, Erode, Salem",
    status: "Active",
    deadline: "Dec 2025",
    description: "Subsidy for drip and sprinkler irrigation installation.",
    color: "cyan",
  },
  {
    id: 4,
    name: "Kisan Credit Card (KCC)",
    category: "Credit Support",
    benefit: "Loan up to ₹3 Lakh @ 4%",
    eligibility: "Farmers with land records",
    district: "All Districts",
    status: "Active",
    deadline: "Ongoing",
    description: "Short-term credit for crop production at concessional interest rates.",
    color: "purple",
  },
  {
    id: 5,
    name: "Soil Health Card Scheme",
    category: "Soil Management",
    benefit: "Free soil testing",
    eligibility: "All farmers",
    district: "All Districts",
    status: "Active",
    deadline: "Ongoing",
    description: "Free soil testing and customized fertilizer recommendations.",
    color: "orange",
  },
  {
    id: 6,
    name: "TNAU Technology Package",
    category: "Technology",
    benefit: "Free advisory & seeds",
    eligibility: "Small farmers < 2.5 acres",
    district: "All TN Districts",
    status: "Active",
    deadline: "Kharif 2025",
    description: "High-yielding seed varieties and agronomic advice from TNAU.",
    color: "emerald",
  },
]

export const mockNearbyServices = [
  { type: "Fertilizer Store", name: "Rajan Agro Center", distance: "2.3 km", rating: 4.5 },
  { type: "Market", name: "Coimbatore APMC Yard", distance: "5.1 km", rating: 4.2 },
  { type: "Water Source", name: "Bhavani Canal Outlet", distance: "1.8 km", rating: null },
  { type: "Agricultural Office", name: "Block Agriculture Office", distance: "3.7 km", rating: 4.0 },
]

export const mockChatHistory = [
  {
    role: "assistant",
    text: "வணக்கம்! நான் AgroSage AI உதவியாளர். உங்கள் வயல் பற்றிய எந்த கேள்வியையும் கேளுங்கள்!",
    translation: "Hello! I am AgroSage AI assistant. Ask me anything about your farm!",
    time: "10:00 AM",
  },
]

export const mockAnalytics = {
  waterUsage: [
    { month: "Jan", usage: 220, optimal: 200 },
    { month: "Feb", usage: 180, optimal: 190 },
    { month: "Mar", usage: 250, optimal: 220 },
    { month: "Apr", usage: 310, optimal: 260 },
    { month: "May", usage: 290, optimal: 240 },
    { month: "Jun", usage: 200, optimal: 210 },
  ],
  cropHealth: [
    { week: "W1", health: 78 },
    { week: "W2", health: 82 },
    { week: "W3", health: 75 },
    { week: "W4", health: 88 },
    { week: "W5", health: 91 },
    { week: "W6", health: 85 },
  ],
  rainfallForecast: [
    { day: "Mon", actual: 5, forecast: 8 },
    { day: "Tue", actual: 0, forecast: 2 },
    { day: "Wed", actual: 18, forecast: 15 },
    { day: "Thu", actual: 25, forecast: 22 },
    { day: "Fri", actual: 3, forecast: 5 },
    { day: "Sat", actual: 0, forecast: 0 },
    { day: "Sun", actual: 8, forecast: 10 },
  ],
  diseaseAlerts: [
    { month: "Jan", alerts: 2 },
    { month: "Feb", alerts: 1 },
    { month: "Mar", alerts: 4 },
    { month: "Apr", alerts: 6 },
    { month: "May", alerts: 3 },
    { month: "Jun", alerts: 2 },
  ],
  yieldPrediction: [
    { crop: "Paddy", predicted: 4.2, actual: 3.9 },
    { crop: "Sugarcane", predicted: 85, actual: 88 },
    { crop: "Cotton", predicted: 2.1, actual: 1.9 },
    { crop: "Groundnut", predicted: 1.8, actual: 2.0 },
  ],
}

export const aiInsightQuotes = [
  "Soil moisture is 14% below optimal. Schedule irrigation in 18 hours.",
  "Pest pressure index: MEDIUM. Monitor for brown planthopper in next 72 hours.",
  "Weather window ideal for pesticide application: Tomorrow 6-9 AM.",
  "Market price alert: Paddy prices up 8% in Coimbatore APMC this week.",
  "TNAU advisory: Apply 25kg urea/acre at tillering stage for your crop age.",
]
