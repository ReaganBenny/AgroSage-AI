import axios from 'axios'
import {
  mockWeather, mockFarmInsights, mockIrrigation,
  mockDiseases, mockNearbyServices, mockChatHistory
} from '../data/mockData'

const BASE_URL = '/api'

const delay = (ms) => new Promise((r) => setTimeout(r, ms))

export async function getWeather(lat, lon) {
  try {
    const { data } = await axios.get(`${BASE_URL}/weather`, { params: { lat, lon } })
    return data
  } catch {
    await delay(600)
    return mockWeather
  }
}

export async function getFarmInsights(lat, lon) {
  try {
    const { data } = await axios.get(`${BASE_URL}/farm-insights`, { params: { lat, lon } })
    return data
  } catch {
    await delay(800)
    return mockFarmInsights
  }
}

export async function analyzeCrop(imageFile) {
  try {
    const form = new FormData()
    form.append('file', imageFile)
    const { data } = await axios.post(`${BASE_URL}/analyze-crop`, form)
    return data
  } catch {
    await delay(2500)
    return mockDiseases[Math.random() > 0.5 ? 0 : 1]
  }
}

export async function getIrrigationAdvice(cropType, weather) {
  try {
    const { data } = await axios.get(`${BASE_URL}/irrigation-advice`, { params: { cropType, ...weather } })
    return data
  } catch {
    await delay(700)
    return mockIrrigation
  }
}

export async function sendChatMessage(message, language = 'ta') {
  try {
    const { data } = await axios.post(`${BASE_URL}/chatbot`, { message, language })
    return data
  } catch {
    await delay(1200)
    const responses = [
      {
        text: "நாளை மழை வரும் வாய்ப்பு 65% உள்ளது. காலை 6 மணிக்கு நீர்ப்பாசனம் செய்யுங்கள்.",
        translation: "There is 65% chance of rain tomorrow. Irrigate at 6 AM.",
        confidence: 0.89,
      },
      {
        text: "நெல் பயிருக்கு யூரியா 25 கிலோ/ஏக்கர் தூவல் நிலையில் போடுங்கள்.",
        translation: "Apply 25kg urea per acre for paddy at tillering stage.",
        confidence: 0.92,
      },
      {
        text: "மண் ஈரப்பதம் 61% உள்ளது. உகந்த அளவு 75%. 18 மணி நேரத்தில் நீர்ப்பாசனம் திட்டமிடுங்கள்.",
        translation: "Soil moisture is 61%. Optimal is 75%. Plan irrigation in 18 hours.",
        confidence: 0.95,
      },
      {
        text: "தற்போதைய வானிலை நிலைமைகளில் பூச்சிக்கொல்லி தெளிக்க நாளை காலை 6-9 மணி சரியான நேரம்.",
        translation: "Tomorrow morning 6-9 AM is ideal for pesticide application under current conditions.",
        confidence: 0.87,
      },
    ]
    return responses[Math.floor(Math.random() * responses.length)]
  }
}

export async function getNearbyServices(lat, lon) {
  try {
    const { data } = await axios.get(`${BASE_URL}/nearby-services`, { params: { lat, lon } })
    return data
  } catch {
    await delay(500)
    return mockNearbyServices
  }
}
