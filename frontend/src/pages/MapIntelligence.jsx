import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import {
  MapPin, Thermometer, Droplets, CloudRain, Wind, Leaf,
  Store, ShoppingCart, Waves, AlertTriangle, TrendingUp,
  Loader2, Navigation, ZoomIn, ZoomOut, Layers
} from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { mockWeather, mockFarmInsights, mockNearbyServices } from '../data/mockData'

const COIMBATORE = { lat: 11.0168, lng: 76.9558 }

const riskColors = {
  Low: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
  Medium: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
  High: 'text-red-400 bg-red-500/10 border-red-500/30',
}

const cropSuitability = [
  { crop: 'Paddy', suitability: 92, color: '#10b981' },
  { crop: 'Sugarcane', suitability: 85, color: '#3b82f6' },
  { crop: 'Cotton', suitability: 78, color: '#8b5cf6' },
  { crop: 'Groundnut', suitability: 88, color: '#f59e0b' },
  { crop: 'Maize', suitability: 71, color: '#06b6d4' },
]

const rainfallData = [
  { day: 'Mon', mm: 5 }, { day: 'Tue', mm: 0 }, { day: 'Wed', mm: 18 },
  { day: 'Thu', mm: 25 }, { day: 'Fri', mm: 3 }, { day: 'Sat', mm: 0 }, { day: 'Sun', mm: 8 },
]

const serviceIcons = {
  'Fertilizer Store': Store,
  'Market': ShoppingCart,
  'Water Source': Waves,
  'Agricultural Office': Leaf,
}

export default function MapIntelligence() {
  const mapRef = useRef(null)
  const googleMapRef = useRef(null)
  const markerRef = useRef(null)
  const [location, setLocation] = useState(COIMBATORE)
  const [locationName, setLocationName] = useState('Coimbatore, Tamil Nadu')
  const [loading, setLoading] = useState(false)
  const [panelData, setPanelData] = useState(null)
  const [mapLoaded, setMapLoaded] = useState(false)
  const [isSatellite, setIsSatellite] = useState(false)
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY

  function toggleMapType() {
    const map = googleMapRef.current
    if (!map) return
    const next = !isSatellite
    map.setMapTypeId(next ? 'satellite' : 'roadmap')
    // Dark styles only apply on roadmap
    map.setOptions({ styles: next ? [] : darkMapStyles })
    setIsSatellite(next)
  }

  useEffect(() => {
    if (!apiKey) {
      setMapLoaded(false)
      setPanelData({ ...mockWeather, ...mockFarmInsights })
      return
    }
    const script = document.createElement('script')
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`
    script.async = true
    script.onload = () => initMap()
    document.head.appendChild(script)
    return () => { if (script.parentNode) document.head.removeChild(script) }
  }, [])

  function initMap() {
    if (!mapRef.current) return
    const map = new window.google.maps.Map(mapRef.current, {
      center: COIMBATORE,
      zoom: 12,
      styles: darkMapStyles,
      disableDefaultUI: true,
      zoomControl: false,
    })
    googleMapRef.current = map

    const marker = new window.google.maps.Marker({
      position: COIMBATORE,
      map,
      draggable: true,
      icon: {
        url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
          <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40">
            <circle cx="20" cy="20" r="12" fill="#10b981" opacity="0.3"/>
            <circle cx="20" cy="20" r="8" fill="#10b981"/>
            <circle cx="20" cy="20" r="4" fill="white"/>
          </svg>`),
        anchor: new window.google.maps.Point(20, 20),
      },
    })
    markerRef.current = marker

    map.addListener('click', (e) => updateLocation(e.latLng.lat(), e.latLng.lng()))
    marker.addListener('dragend', (e) => updateLocation(e.latLng.lat(), e.latLng.lng()))
    setMapLoaded(true)
    handleFetchData(COIMBATORE.lat, COIMBATORE.lng)
  }

  async function updateLocation(lat, lng) {
    setLocation({ lat, lng })
    if (markerRef.current) markerRef.current.setPosition({ lat, lng })
    if (googleMapRef.current) googleMapRef.current.panTo({ lat, lng })
    await handleFetchData(lat, lng)
  }

  async function handleFetchData(lat, lng) {
    setLoading(true)
    await new Promise(r => setTimeout(r, 900))
    setPanelData({ ...mockWeather, ...mockFarmInsights, lat, lng })
    setLoading(false)
  }

  function handleGeolocate() {
    if (!navigator.geolocation) return
    navigator.geolocation.getCurrentPosition(
      (pos) => updateLocation(pos.coords.latitude, pos.coords.longitude),
      () => {}
    )
  }

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload?.length) return (
      <div className="bg-slate-900 border border-white/10 rounded-xl p-2 text-xs">
        <p className="text-slate-400">{label}: <span className="text-blue-400 font-bold">{payload[0].value}mm</span></p>
      </div>
    )
    return null
  }

  return (
    <div className="flex gap-6 h-full min-h-[calc(100vh-160px)]">
      {/* Map */}
      <div className="flex-1 relative rounded-2xl overflow-hidden glass-card">
        {!apiKey ? (
          <MockMap location={location} onUpdate={updateLocation} />
        ) : (
          <div ref={mapRef} className="w-full h-full min-h-[450px]" />
        )}

        {/* Map controls */}
        <div className="absolute top-4 right-4 flex flex-col gap-2 z-10">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => googleMapRef.current?.setZoom((googleMapRef.current.getZoom() || 12) + 1)}
            className="w-9 h-9 rounded-xl glass flex items-center justify-center text-white hover:bg-white/20 transition-colors"
          >
            <ZoomIn className="w-4 h-4" />
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => googleMapRef.current?.setZoom((googleMapRef.current.getZoom() || 12) - 1)}
            className="w-9 h-9 rounded-xl glass flex items-center justify-center text-white hover:bg-white/20 transition-colors"
          >
            <ZoomOut className="w-4 h-4" />
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={handleGeolocate}
            className="w-9 h-9 rounded-xl glass flex items-center justify-center text-emerald-400 hover:bg-white/20 transition-colors"
          >
            <Navigation className="w-4 h-4" />
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={toggleMapType}
            title={isSatellite ? 'Switch to Road map' : 'Switch to Satellite'}
            className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${
              isSatellite
                ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/40'
                : 'glass text-slate-300 hover:bg-white/20'
            }`}
          >
            <Layers className="w-4 h-4" />
          </motion.button>
        </div>

        {/* Location badge */}
        <div className="absolute top-4 left-4 z-10">
          <div className="glass px-3 py-2 rounded-xl flex items-center gap-2">
            <MapPin className="w-4 h-4 text-emerald-400" />
            <span className="text-white text-xs font-medium">{locationName}</span>
          </div>
        </div>

        {/* Click hint */}
        {!panelData && (
          <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
            <div className="glass rounded-2xl px-6 py-4 text-center">
              <MapPin className="w-8 h-8 text-emerald-400 mx-auto mb-2 animate-bounce" />
              <p className="text-white font-semibold">Click anywhere on the map</p>
              <p className="text-slate-400 text-xs">to get farm intelligence for that location</p>
            </div>
          </div>
        )}
      </div>

      {/* Side Panel */}
      <div className="w-80 flex flex-col gap-4 overflow-y-auto">
        <div className="glass-card rounded-2xl p-4">
          <h3 className="text-white font-semibold text-sm mb-1 flex items-center gap-2">
            <Leaf className="w-4 h-4 text-emerald-400" />
            Farm Intelligence Panel
          </h3>
          <p className="text-slate-400 text-xs">{locationName}</p>
        </div>

        {loading && (
          <div className="glass-card rounded-2xl p-6 flex items-center justify-center gap-3">
            <Loader2 className="w-5 h-5 text-emerald-400 animate-spin" />
            <span className="text-slate-300 text-sm">Analyzing location...</span>
          </div>
        )}

        {!loading && panelData && (
          <>
            {/* Weather */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="glass-card rounded-2xl p-4">
              <p className="text-slate-400 text-xs mb-3 uppercase tracking-wider">Current Weather</p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: Thermometer, label: 'Temp', value: `${mockWeather.temperature}°C`, color: 'text-orange-400' },
                  { icon: Droplets, label: 'Humidity', value: `${mockWeather.humidity}%`, color: 'text-blue-400' },
                  { icon: CloudRain, label: 'Rainfall', value: `${mockWeather.rainfall}mm`, color: 'text-cyan-400' },
                  { icon: Wind, label: 'Wind', value: `${mockWeather.windSpeed}km/h`, color: 'text-purple-400' },
                ].map(({ icon: Icon, label, value, color }) => (
                  <div key={label} className="bg-white/5 rounded-xl p-3">
                    <Icon className={`w-4 h-4 ${color} mb-1`} />
                    <p className="text-slate-500 text-[10px]">{label}</p>
                    <p className={`text-sm font-bold ${color}`}>{value}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Crop Suitability */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="glass-card rounded-2xl p-4">
              <p className="text-slate-400 text-xs mb-3 uppercase tracking-wider">Crop Suitability</p>
              <div className="space-y-2">
                {cropSuitability.map(({ crop, suitability, color }) => (
                  <div key={crop}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-300">{crop}</span>
                      <span style={{ color }}>{suitability}%</span>
                    </div>
                    <div className="h-1.5 bg-slate-700 rounded-full">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${suitability}%` }}
                        transition={{ duration: 1, delay: 0.3 }}
                        className="h-1.5 rounded-full"
                        style={{ backgroundColor: color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Risk Indicators */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 }} className="glass-card rounded-2xl p-4">
              <p className="text-slate-400 text-xs mb-3 uppercase tracking-wider">Risk Indicators</p>
              <div className="space-y-2">
                {[
                  { label: 'Drought Risk', value: mockFarmInsights.droughtRisk },
                  { label: 'Pest Risk', value: mockFarmInsights.pestRisk },
                  { label: 'Flood Risk', value: 'Low' },
                ].map(({ label, value }) => (
                  <div key={label} className="flex items-center justify-between">
                    <span className="text-slate-400 text-xs">{label}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full border ${riskColors[value] || riskColors.Low}`}>
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Rainfall Forecast Chart */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="glass-card rounded-2xl p-4">
              <p className="text-slate-400 text-xs mb-3 uppercase tracking-wider">7-Day Rainfall (mm)</p>
              <ResponsiveContainer width="100%" height={100}>
                <BarChart data={rainfallData} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
                  <XAxis dataKey="day" tick={{ fill: '#64748b', fontSize: 9 }} />
                  <YAxis tick={{ fill: '#64748b', fontSize: 9 }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="mm" fill="#06b6d4" radius={[3, 3, 0, 0]} opacity={0.8} />
                </BarChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Irrigation Advice */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 }} className="glass-card rounded-2xl p-4 border border-emerald-500/20 bg-emerald-500/5">
              <p className="text-emerald-400 text-xs font-semibold mb-2 flex items-center gap-1">
                <Droplets className="w-3 h-3" /> Irrigation Advisory
              </p>
              <p className="text-slate-300 text-xs leading-relaxed">
                Schedule irrigation tomorrow 6 AM. Apply 45mm for paddy. Rain on Wed may reduce Thu irrigation by 30%.
              </p>
            </motion.div>

            {/* Nearby Services */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="glass-card rounded-2xl p-4">
              <p className="text-slate-400 text-xs mb-3 uppercase tracking-wider">Nearby Services</p>
              <div className="space-y-2">
                {mockNearbyServices.map(({ type, name, distance, rating }) => {
                  const Icon = serviceIcons[type] || Store
                  return (
                    <div key={name} className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 transition-colors">
                      <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-4 h-4 text-blue-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-white text-xs font-medium truncate">{name}</p>
                        <p className="text-slate-500 text-[10px]">{type}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-slate-300 text-xs">{distance}</p>
                        {rating && <p className="text-amber-400 text-[10px]">★ {rating}</p>}
                      </div>
                    </div>
                  )
                })}
              </div>
            </motion.div>
          </>
        )}

        {!loading && !panelData && (
          <div className="glass-card rounded-2xl p-6 text-center">
            <MapPin className="w-10 h-10 text-slate-600 mx-auto mb-3" />
            <p className="text-slate-400 text-sm">Click on the map to get location insights</p>
          </div>
        )}
      </div>
    </div>
  )
}

function MockMap({ location, onUpdate }) {
  const [marker, setMarker] = useState({ x: 50, y: 50 })

  const handleClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setMarker({ x, y })
    const lat = COIMBATORE.lat + (y - 50) * 0.01
    const lng = COIMBATORE.lng + (x - 50) * 0.01
    onUpdate(lat, lng)
  }

  return (
    <div
      className="w-full h-full min-h-[450px] cursor-crosshair relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #0f1f0f 0%, #1a2a1a 25%, #0d1a0d 50%, #1a2a1a 75%, #0f1f0f 100%)',
      }}
      onClick={handleClick}
    >
      {/* Grid */}
      <svg className="absolute inset-0 w-full h-full opacity-10">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#10b981" strokeWidth="0.5"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* Simulated roads */}
      <svg className="absolute inset-0 w-full h-full opacity-20">
        <line x1="0%" y1="50%" x2="100%" y2="50%" stroke="#374151" strokeWidth="3"/>
        <line x1="50%" y1="0%" x2="50%" y2="100%" stroke="#374151" strokeWidth="3"/>
        <line x1="0%" y1="30%" x2="100%" y2="70%" stroke="#374151" strokeWidth="2"/>
        <line x1="20%" y1="0%" x2="80%" y2="100%" stroke="#374151" strokeWidth="1.5"/>
      </svg>

      {/* Region highlights */}
      <div className="absolute" style={{ left: '30%', top: '35%', width: '25%', height: '20%' }}>
        <div className="w-full h-full rounded-xl border border-emerald-500/30 bg-emerald-500/5" />
      </div>
      <div className="absolute" style={{ left: '55%', top: '45%', width: '20%', height: '25%' }}>
        <div className="w-full h-full rounded-xl border border-blue-500/30 bg-blue-500/5" />
      </div>

      {/* Labels */}
      <div className="absolute text-emerald-400/60 text-xs" style={{ left: '32%', top: '38%' }}>Paddy Zone</div>
      <div className="absolute text-blue-400/60 text-xs" style={{ left: '57%', top: '48%' }}>Canal Area</div>

      {/* Marker */}
      <div
        className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
        style={{ left: `${marker.x}%`, top: `${marker.y}%` }}
      >
        <div className="relative">
          <div className="absolute inset-0 w-10 h-10 rounded-full bg-emerald-400/30 animate-ping" style={{ margin: '-8px' }} />
          <div className="w-6 h-6 rounded-full bg-emerald-500 border-2 border-white shadow-lg flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-white" />
          </div>
        </div>
      </div>

      {/* Service pins */}
      {[
        { x: 35, y: 25, color: '#f59e0b', label: 'Market' },
        { x: 65, y: 60, color: '#3b82f6', label: 'Canal' },
        { x: 25, y: 65, color: '#10b981', label: 'Store' },
      ].map(({ x, y, color, label }) => (
        <div key={label} className="absolute transform -translate-x-1/2 -translate-y-1/2" style={{ left: `${x}%`, top: `${y}%` }}>
          <div className="w-3 h-3 rounded-full border-2 border-white" style={{ backgroundColor: color }} />
          <span className="absolute top-4 left-1/2 -translate-x-1/2 text-[9px] whitespace-nowrap" style={{ color }}>{label}</span>
        </div>
      ))}

      {/* Demo label */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 glass px-4 py-2 rounded-xl text-xs text-slate-400 border border-white/10">
        Demo Map — Add VITE_GOOGLE_MAPS_API_KEY for live Google Maps
      </div>
    </div>
  )
}

const darkMapStyles = [
  { elementType: 'geometry', stylers: [{ color: '#0f1629' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#0f1629' }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#746855' }] },
  { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#1e293b' }] },
  { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#0e1a2d' }] },
  { featureType: 'landscape', elementType: 'geometry', stylers: [{ color: '#0a1a0a' }] },
  { featureType: 'poi.park', elementType: 'geometry', stylers: [{ color: '#0d2010' }] },
]
