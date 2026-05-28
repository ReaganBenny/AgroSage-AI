import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  CloudRain, Thermometer, Droplets, Wind, Microscope, Map,
  TrendingUp, AlertTriangle, CheckCircle, Calendar, Zap,
  Leaf, ArrowRight, RefreshCw, Sun, Cloud
} from 'lucide-react'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'
import { mockWeather, mockFarmInsights, mockIrrigation, aiInsightQuotes } from '../data/mockData'

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }),
}

function StatCard({ icon: Icon, label, value, unit, color, bg, index }) {
  return (
    <motion.div
      custom={index}
      variants={fadeIn}
      initial="hidden"
      animate="visible"
      className="glass-card rounded-2xl p-5"
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-slate-400 text-xs font-medium uppercase tracking-wider">{label}</span>
        <div className={`w-8 h-8 rounded-lg ${bg} flex items-center justify-center`}>
          <Icon className={`w-4 h-4 ${color}`} />
        </div>
      </div>
      <div className="flex items-end gap-1">
        <span className={`text-3xl font-black ${color}`}>{value}</span>
        <span className="text-slate-400 text-sm mb-1">{unit}</span>
      </div>
    </motion.div>
  )
}

function AIInsightBanner({ quote }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="glass-card rounded-2xl p-4 border border-emerald-500/20 bg-gradient-to-r from-emerald-500/5 to-transparent"
    >
      <div className="flex items-start gap-3">
        <div className="relative flex-shrink-0">
          <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center">
            <Zap className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />
        </div>
        <div>
          <p className="text-emerald-400 text-xs font-semibold mb-1">🤖 AI Insight</p>
          <p className="text-slate-200 text-sm leading-relaxed">{quote}</p>
        </div>
      </div>
    </motion.div>
  )
}

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div className="bg-slate-900 border border-white/10 rounded-xl p-3 text-xs">
        <p className="text-slate-400 mb-1">{label}</p>
        {payload.map((p) => (
          <p key={p.name} style={{ color: p.color }} className="font-semibold">{p.name}: {p.value}</p>
        ))}
      </div>
    )
  }
  return null
}

export default function Dashboard() {
  const navigate = useNavigate()
  const [quoteIdx, setQuoteIdx] = useState(0)
  const [loading, setLoading] = useState(true)
  const weather = mockWeather
  const farm = mockFarmInsights
  const irrigation = mockIrrigation

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 800)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => setQuoteIdx(i => (i + 1) % aiInsightQuotes.length), 6000)
    return () => clearInterval(interval)
  }, [])

  const weeklyLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  const weeklyData = irrigation.weeklyUsage.map((v, i) => ({ day: weeklyLabels[i], water: v, rain: weather.forecast[i]?.rain || 0 }))

  if (loading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="shimmer rounded-2xl h-28" />
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* AI Insight Banner */}
      <AIInsightBanner quote={aiInsightQuotes[quoteIdx]} />

      {/* Weather + Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard index={0} icon={Thermometer} label="Temperature" value={weather.temperature} unit="°C" color="text-orange-400" bg="bg-orange-500/10" />
        <StatCard index={1} icon={Droplets} label="Humidity" value={weather.humidity} unit="%" color="text-blue-400" bg="bg-blue-500/10" />
        <StatCard index={2} icon={CloudRain} label="Rainfall" value={weather.rainfall} unit="mm" color="text-cyan-400" bg="bg-cyan-500/10" />
        <StatCard index={3} icon={Wind} label="Wind Speed" value={weather.windSpeed} unit="km/h" color="text-purple-400" bg="bg-purple-500/10" />
      </div>

      {/* Main grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {/* Crop Health */}
        <motion.div custom={4} variants={fadeIn} initial="hidden" animate="visible" className="glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold">Crop Health</h3>
            <CheckCircle className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="flex items-center justify-center mb-4">
            <div className="relative w-32 h-32">
              <svg className="w-32 h-32 -rotate-90" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="50" fill="none" stroke="#1e293b" strokeWidth="12" />
                <circle
                  cx="60" cy="60" r="50" fill="none"
                  stroke="#10b981" strokeWidth="12"
                  strokeDasharray={`${farm.cropHealth * 3.14} ${314}`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-black text-emerald-400">{farm.cropHealth}%</span>
                <span className="text-slate-400 text-xs">Health Index</span>
              </div>
            </div>
          </div>
          <div className="space-y-2">
            {[
              { label: 'Soil Moisture', value: farm.soilMoisture, max: 100, color: 'bg-blue-500' },
              { label: 'Nutrient Level', value: 74, max: 100, color: 'bg-purple-500' },
              { label: 'Crop Vigor', value: 88, max: 100, color: 'bg-emerald-500' },
            ].map(({ label, value, color }) => (
              <div key={label}>
                <div className="flex justify-between text-xs text-slate-400 mb-1">
                  <span>{label}</span><span>{value}%</span>
                </div>
                <div className="h-1.5 bg-slate-700 rounded-full">
                  <div className={`h-1.5 ${color} rounded-full transition-all duration-1000`} style={{ width: `${value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Water Usage Chart */}
        <motion.div custom={5} variants={fadeIn} initial="hidden" animate="visible" className="glass-card rounded-2xl p-6 md:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold">Weekly Water Usage</h3>
            <div className="flex gap-3 text-xs text-slate-400">
              <span className="flex items-center gap-1"><span className="w-3 h-1 rounded bg-blue-400 inline-block" />Water</span>
              <span className="flex items-center gap-1"><span className="w-3 h-1 rounded bg-cyan-400 inline-block" />Rain</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={weeklyData}>
              <defs>
                <linearGradient id="waterGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="rainGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" stroke="#475569" tick={{ fill: '#64748b', fontSize: 11 }} />
              <YAxis stroke="#475569" tick={{ fill: '#64748b', fontSize: 11 }} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="water" stroke="#3b82f6" fill="url(#waterGrad)" strokeWidth={2} />
              <Area type="monotone" dataKey="rain" stroke="#06b6d4" fill="url(#rainGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Quick actions + forecast */}
      <div className="grid md:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <motion.div custom={6} variants={fadeIn} initial="hidden" animate="visible" className="glass-card rounded-2xl p-6">
          <h3 className="text-white font-semibold mb-4">Quick Actions</h3>
          <div className="space-y-3">
            {[
              { label: 'Detect Disease', icon: Microscope, path: '/disease', color: 'from-emerald-500 to-teal-500' },
              { label: 'Farm Map', icon: Map, path: '/map', color: 'from-blue-500 to-cyan-500' },
              { label: 'Irrigation Plan', icon: Droplets, path: '/irrigation', color: 'from-cyan-500 to-blue-500' },
              { label: 'AI Assistant', icon: Zap, path: '/assistant', color: 'from-purple-500 to-pink-500' },
            ].map(({ label, icon: Icon, path, color }) => (
              <motion.button
                key={label}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate(path)}
                className="w-full flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-all"
              >
                <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${color} flex items-center justify-center flex-shrink-0`}>
                  <Icon className="w-4 h-4 text-white" />
                </div>
                <span className="text-slate-200 text-sm font-medium">{label}</span>
                <ArrowRight className="w-4 h-4 text-slate-500 ml-auto" />
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* 7-day Forecast */}
        <motion.div custom={7} variants={fadeIn} initial="hidden" animate="visible" className="glass-card rounded-2xl p-6 md:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold">7-Day Forecast</h3>
            <span className="text-slate-400 text-xs">{weather.location}</span>
          </div>
          <div className="grid grid-cols-7 gap-2">
            {weather.forecast.map(({ day, temp, rain, icon }) => (
              <div key={day} className="flex flex-col items-center gap-2 p-2 rounded-xl bg-white/5">
                <span className="text-slate-400 text-xs">{day}</span>
                <span className="text-xl">{icon}</span>
                <span className="text-white text-sm font-semibold">{temp}°</span>
                <div className="flex items-center gap-0.5">
                  <CloudRain className="w-2.5 h-2.5 text-blue-400" />
                  <span className="text-blue-400 text-[10px]">{rain}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Irrigation Schedule + Yield Prediction */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Irrigation schedule */}
        <motion.div custom={8} variants={fadeIn} initial="hidden" animate="visible" className="glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold">Irrigation Schedule</h3>
            <span className="text-emerald-400 text-xs font-medium bg-emerald-500/10 px-2 py-1 rounded-lg">{farm.irrigationStatus}</span>
          </div>
          <div className="space-y-2">
            {irrigation.schedule.map(({ day, amount, status }) => (
              <div key={day} className="flex items-center gap-3">
                <span className="text-slate-400 text-xs w-8">{day}</span>
                <div className="flex-1 h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className={`h-2 rounded-full transition-all ${
                      status === 'done' ? 'bg-slate-500' :
                      status === 'upcoming' ? 'bg-emerald-400' :
                      status === 'rain-adjusted' ? 'bg-cyan-400' : 'bg-blue-400'
                    }`}
                    style={{ width: `${(amount / 50) * 100}%` }}
                  />
                </div>
                <span className="text-slate-300 text-xs w-12 text-right">{amount > 0 ? `${amount}mm` : '—'}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                  status === 'done' ? 'text-slate-500 bg-slate-500/10' :
                  status === 'upcoming' ? 'text-emerald-400 bg-emerald-500/10' :
                  status === 'rain-adjusted' ? 'text-cyan-400 bg-cyan-500/10' : 'text-blue-400 bg-blue-500/10'
                }`}>{status}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Yield & Risk */}
        <motion.div custom={9} variants={fadeIn} initial="hidden" animate="visible" className="glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold">AI Yield Prediction</h3>
            <TrendingUp className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="text-center mb-6">
            <div className="text-4xl font-black gradient-text mb-1">{farm.yieldPrediction}</div>
            <p className="text-slate-400 text-sm">Predicted yield for current season</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Drought Risk', value: farm.droughtRisk, color: farm.droughtRisk === 'Low' ? 'text-emerald-400 bg-emerald-500/10' : 'text-amber-400 bg-amber-500/10' },
              { label: 'Pest Risk', value: farm.pestRisk, color: farm.pestRisk === 'Low' ? 'text-emerald-400 bg-emerald-500/10' : 'text-amber-400 bg-amber-500/10' },
              { label: 'Next Irrigation', value: 'Tomorrow', color: 'text-blue-400 bg-blue-500/10' },
              { label: 'Crop Type', value: irrigation.cropType, color: 'text-purple-400 bg-purple-500/10' },
            ].map(({ label, value, color }) => (
              <div key={label} className={`rounded-xl p-3 ${color.split(' ')[1]}`}>
                <p className="text-slate-400 text-xs mb-1">{label}</p>
                <p className={`font-semibold text-sm ${color.split(' ')[0]}`}>{value}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Recommended crops */}
      <motion.div custom={10} variants={fadeIn} initial="hidden" animate="visible" className="glass-card rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white font-semibold">Recommended Crops for Your Region</h3>
          <Leaf className="w-5 h-5 text-emerald-400" />
        </div>
        <div className="flex flex-wrap gap-3">
          {farm.recommendedCrops.map((crop, i) => (
            <motion.div
              key={crop}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 + 0.5 }}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500/10 to-blue-500/10 border border-emerald-500/20 text-emerald-300 text-sm font-medium"
            >
              🌾 {crop}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
