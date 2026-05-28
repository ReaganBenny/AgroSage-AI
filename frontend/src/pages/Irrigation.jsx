import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  Droplets, Thermometer, CloudRain, Wind, Leaf,
  Calendar, AlertTriangle, TrendingUp, CheckCircle, Loader2, RefreshCw
} from 'lucide-react'
import { RadialBarChart, RadialBar, ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts'
import { mockIrrigation, mockWeather } from '../data/mockData'
import { getIrrigationAdvice } from '../services/api'

const CROPS = ['Paddy', 'Sugarcane', 'Cotton', 'Groundnut', 'Maize', 'Vegetables', 'Banana']

function GaugeChart({ value, max, label, color, unit }) {
  const pct = (value / max) * 100
  const data = [{ value: pct, fill: color }, { value: 100 - pct, fill: 'transparent' }]

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-28 h-28">
        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart
            innerRadius="65%" outerRadius="100%"
            startAngle={220} endAngle={-40}
            data={[{ value: pct, fill: color }]}
          >
            <RadialBar dataKey="value" cornerRadius={4} background={{ fill: '#1e293b' }} />
          </RadialBarChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xl font-black" style={{ color }}>{value}</span>
          <span className="text-slate-500 text-[10px]">{unit}</span>
        </div>
      </div>
      <p className="text-slate-400 text-xs mt-1">{label}</p>
    </div>
  )
}

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) return (
    <div className="bg-slate-900 border border-white/10 rounded-xl p-3 text-xs">
      <p className="text-slate-400 mb-1">{label}</p>
      {payload.map(p => (
        <p key={p.name} style={{ color: p.color }}>{p.name}: {p.value}mm</p>
      ))}
    </div>
  )
  return null
}

export default function Irrigation() {
  const [crop, setCrop] = useState('Paddy')
  const [data, setData] = useState(mockIrrigation)
  const [loading, setLoading] = useState(false)

  async function fetchAdvice() {
    setLoading(true)
    const result = await getIrrigationAdvice(crop, mockWeather)
    setData(result)
    setLoading(false)
  }

  useEffect(() => { fetchAdvice() }, [crop])

  const weekLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  const chartData = data.weeklyUsage.map((v, i) => ({
    day: weekLabels[i],
    water: v,
    rain: mockWeather.forecast[i]?.rain || 0,
  }))

  const stressLevel = 100 - data.currentMoisture
  const stressColor = stressLevel < 25 ? '#10b981' : stressLevel < 50 ? '#f59e0b' : '#ef4444'

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="glass-card rounded-2xl p-5 flex flex-wrap items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
          <Droplets className="w-6 h-6 text-white" />
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="text-white font-bold text-lg">Smart Irrigation Engine</h2>
          <p className="text-slate-400 text-sm">AI-powered water management for maximum yield with minimum waste</p>
        </div>

        {/* Crop selector */}
        <div className="flex items-center gap-2">
          <Leaf className="w-4 h-4 text-emerald-400" />
          <select
            value={crop}
            onChange={e => setCrop(e.target.value)}
            className="bg-white/5 border border-white/10 text-white text-sm rounded-xl px-3 py-2 focus:outline-none focus:border-emerald-500/50"
          >
            {CROPS.map(c => <option key={c} value={c} className="bg-slate-900">{c}</option>)}
          </select>
        </div>

        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={fetchAdvice}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 rounded-xl gradient-btn text-white text-sm font-medium"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
          Refresh
        </motion.button>
      </motion.div>

      {/* AI Recommendation Banner */}
      <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}
        className="glass-card rounded-2xl p-5 border border-cyan-500/20 bg-gradient-to-r from-cyan-500/5 to-blue-500/5"
      >
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center flex-shrink-0">
            <Droplets className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <p className="text-cyan-400 text-xs font-semibold mb-1">🤖 AI Irrigation Recommendation</p>
            <p className="text-white font-medium">{data.recommendation}</p>
          </div>
        </div>
      </motion.div>

      {/* Gauges row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { component: <GaugeChart value={data.currentMoisture} max={100} label="Soil Moisture" color="#3b82f6" unit="%" />, key: 'moisture' },
          { component: <GaugeChart value={data.optimalMoisture} max={100} label="Optimal Level" color="#10b981" unit="%" />, key: 'optimal' },
          { component: <GaugeChart value={data.waterNeeded} max={100} label="Water Needed" color="#06b6d4" unit="mm" />, key: 'water' },
          { component: <GaugeChart value={stressLevel} max={100} label="Crop Stress" color={stressColor} unit="%" />, key: 'stress' },
        ].map(({ component, key }, i) => (
          <motion.div key={key} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 + 0.2 }}
            className="glass-card rounded-2xl p-5 flex items-center justify-center"
          >
            {component}
          </motion.div>
        ))}
      </div>

      {/* Charts + Schedule */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Water chart */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold">Weekly Water vs Rain (mm)</h3>
            <div className="flex gap-3 text-xs text-slate-400">
              <span className="flex items-center gap-1"><span className="w-3 h-1 rounded bg-blue-400 inline-block" />Water</span>
              <span className="flex items-center gap-1"><span className="w-3 h-1 rounded bg-cyan-400 inline-block" />Rain</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="waterG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.5} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="rainG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" stroke="#475569" tick={{ fill: '#64748b', fontSize: 11 }} />
              <YAxis stroke="#475569" tick={{ fill: '#64748b', fontSize: 11 }} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="water" stroke="#3b82f6" fill="url(#waterG)" strokeWidth={2} name="Water" />
              <Area type="monotone" dataKey="rain" stroke="#06b6d4" fill="url(#rainG)" strokeWidth={2} name="Rain" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Irrigation schedule */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold">Irrigation Schedule</h3>
            <Calendar className="w-4 h-4 text-slate-400" />
          </div>
          <div className="space-y-3">
            {data.schedule.map(({ day, amount, status }) => {
              const statusConfig = {
                done: { color: 'text-slate-500', bar: 'bg-slate-500', badge: 'text-slate-500 bg-slate-500/10' },
                upcoming: { color: 'text-emerald-400', bar: 'bg-emerald-400', badge: 'text-emerald-400 bg-emerald-500/10' },
                'rain-adjusted': { color: 'text-cyan-400', bar: 'bg-cyan-400', badge: 'text-cyan-400 bg-cyan-500/10' },
                planned: { color: 'text-blue-400', bar: 'bg-blue-400', badge: 'text-blue-400 bg-blue-500/10' },
                rest: { color: 'text-slate-600', bar: 'bg-slate-600', badge: 'text-slate-600 bg-slate-600/10' },
              }[status] || {}

              return (
                <div key={day} className="flex items-center gap-3">
                  <span className="text-slate-400 text-xs w-7">{day}</span>
                  <div className="flex-1 h-2 bg-slate-700 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: amount > 0 ? `${(amount / 50) * 100}%` : '0%' }}
                      transition={{ duration: 0.8, delay: 0.5 }}
                      className={`h-2 rounded-full ${statusConfig.bar}`}
                    />
                  </div>
                  <span className="text-slate-300 text-xs w-12 text-right">{amount > 0 ? `${amount}mm` : '—'}</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full ${statusConfig.badge} min-w-[72px] text-center`}>
                    {status.replace('-', ' ')}
                  </span>
                </div>
              )
            })}
          </div>

          <div className="mt-4 p-3 rounded-xl bg-cyan-500/5 border border-cyan-500/20">
            <div className="flex items-center gap-2 text-cyan-400 text-xs">
              <CheckCircle className="w-3.5 h-3.5" />
              <span className="font-medium">Next Irrigation: {data.nextSchedule}</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Tips Grid */}
      <div className="grid md:grid-cols-3 gap-4">
        {[
          {
            icon: Droplets, color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20',
            title: 'Water Quality', tip: 'Use canal water early morning (6-8 AM) for 15% better absorption. Avoid midday irrigation.',
          },
          {
            icon: AlertTriangle, color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/20',
            title: 'Drought Alert', tip: `${data.currentMoisture < 50 ? 'CRITICAL: Soil moisture dangerously low! Irrigate immediately.' : 'Soil moisture acceptable. Monitor daily.'}`,
          },
          {
            icon: TrendingUp, color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20',
            title: 'Water Saving', tip: 'Drip irrigation can save 35-40% water vs flood irrigation. Apply mulch to reduce evaporation.',
          },
        ].map(({ icon: Icon, color, bg, border, title, tip }, i) => (
          <motion.div key={title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 + i * 0.1 }}
            className={`glass-card rounded-2xl p-5 border ${border}`}
          >
            <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center mb-3`}>
              <Icon className={`w-5 h-5 ${color}`} />
            </div>
            <h4 className="text-white font-semibold text-sm mb-2">{title}</h4>
            <p className="text-slate-400 text-xs leading-relaxed">{tip}</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
