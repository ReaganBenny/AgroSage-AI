import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  BarChart3, TrendingUp, TrendingDown, Droplets,
  Leaf, AlertTriangle, Calendar, Zap
} from 'lucide-react'
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, Legend
} from 'recharts'
import { mockAnalytics } from '../data/mockData'

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) return (
    <div className="bg-slate-900 border border-white/10 rounded-xl p-3 text-xs shadow-xl">
      <p className="text-slate-400 mb-1 font-medium">{label}</p>
      {payload.map((p, i) => (
        <p key={i} className="font-semibold" style={{ color: p.color || p.fill }}>
          {p.name}: {p.value}{p.unit || ''}
        </p>
      ))}
    </div>
  )
  return null
}

function MetricCard({ title, value, unit, change, icon: Icon, color, colorClass, index }) {
  const isUp = change > 0
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
      className="glass-card rounded-2xl p-5"
    >
      <div className="flex items-center justify-between mb-3">
        <div className={`w-9 h-9 rounded-xl flex items-center justify-center`} style={{ background: `${color}20` }}>
          <Icon className="w-4 h-4" style={{ color }} />
        </div>
        <div className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-lg ${
          isUp ? 'text-emerald-400 bg-emerald-500/10' : 'text-red-400 bg-red-500/10'
        }`}>
          {isUp ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
          {Math.abs(change)}%
        </div>
      </div>
      <div className="text-3xl font-black mb-0.5" style={{ color }}>{value}</div>
      <p className="text-slate-400 text-xs">{title}</p>
    </motion.div>
  )
}

export default function Analytics() {
  const [period, setPeriod] = useState('6M')
  const data = mockAnalytics

  const radarData = [
    { subject: 'Soil Health', A: 82 },
    { subject: 'Water Eff.', A: 74 },
    { subject: 'Crop Vigor', A: 88 },
    { subject: 'Pest Resist.', A: 65 },
    { subject: 'Yield Index', A: 91 },
    { subject: 'Scheme Use', A: 55 },
  ]

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="glass-card rounded-2xl p-5 flex items-center justify-between"
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center">
            <BarChart3 className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-white font-bold text-lg">Analytics & Insights</h2>
            <p className="text-slate-400 text-sm">Farm performance trends and AI predictions</p>
          </div>
        </div>
        <div className="flex gap-1">
          {['1M', '3M', '6M', '1Y'].map(p => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                period === p
                  ? 'bg-violet-500/20 text-violet-400 border border-violet-500/30'
                  : 'text-slate-400 hover:bg-white/5'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Metrics row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <MetricCard index={0} title="Water Efficiency" value="74%" icon={Droplets} color="#3b82f6" change={+12} />
        <MetricCard index={1} title="Crop Health Score" value="82/100" icon={Leaf} color="#10b981" change={+8} />
        <MetricCard index={2} title="Disease Incidents" value="3" unit=" this month" icon={AlertTriangle} color="#f59e0b" change={-40} />
        <MetricCard index={3} title="Yield Prediction" value="4.2t" icon={TrendingUp} color="#8b5cf6" change={+15} />
      </div>

      {/* Charts row 1 */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Water Usage */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="glass-card rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold">Water Usage vs Optimal (mm)</h3>
            <div className="flex gap-3 text-xs text-slate-400">
              <span className="flex items-center gap-1"><span className="w-3 h-1 rounded bg-blue-400 inline-block" />Actual</span>
              <span className="flex items-center gap-1"><span className="w-3 h-1 rounded bg-emerald-400 inline-block" />Optimal</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={data.waterUsage}>
              <defs>
                <linearGradient id="usageGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="optimalGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid stroke="#1e293b" strokeDasharray="3 3" />
              <XAxis dataKey="month" stroke="#475569" tick={{ fill: '#64748b', fontSize: 11 }} />
              <YAxis stroke="#475569" tick={{ fill: '#64748b', fontSize: 11 }} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="usage" name="Actual" stroke="#3b82f6" fill="url(#usageGrad)" strokeWidth={2} />
              <Area type="monotone" dataKey="optimal" name="Optimal" stroke="#10b981" fill="url(#optimalGrad)" strokeWidth={2} strokeDasharray="4 4" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Crop Health trend */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
          className="glass-card rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold">Crop Health Trend</h3>
            <span className="text-emerald-400 text-xs font-medium bg-emerald-500/10 px-2 py-1 rounded-lg">+8% vs last period</span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={data.cropHealth}>
              <CartesianGrid stroke="#1e293b" strokeDasharray="3 3" />
              <XAxis dataKey="week" stroke="#475569" tick={{ fill: '#64748b', fontSize: 11 }} />
              <YAxis domain={[60, 100]} stroke="#475569" tick={{ fill: '#64748b', fontSize: 11 }} />
              <Tooltip content={<CustomTooltip />} />
              <Line
                type="monotone" dataKey="health" name="Health Score"
                stroke="#10b981" strokeWidth={2.5} dot={{ fill: '#10b981', r: 4 }}
                activeDot={{ r: 6, fill: '#10b981', strokeWidth: 2, stroke: '#fff' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Charts row 2 */}
      <div className="grid md:grid-cols-3 gap-6">
        {/* Rainfall */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="glass-card rounded-2xl p-6 md:col-span-2"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold">Rainfall: Actual vs Forecast (mm)</h3>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={data.rainfallForecast}>
              <CartesianGrid stroke="#1e293b" strokeDasharray="3 3" />
              <XAxis dataKey="day" stroke="#475569" tick={{ fill: '#64748b', fontSize: 11 }} />
              <YAxis stroke="#475569" tick={{ fill: '#64748b', fontSize: 11 }} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: '11px', color: '#64748b' }} />
              <Bar dataKey="actual" name="Actual" fill="#06b6d4" radius={[3, 3, 0, 0]} opacity={0.85} />
              <Bar dataKey="forecast" name="Forecast" fill="#3b82f6" radius={[3, 3, 0, 0]} opacity={0.6} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Farm Radar */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}
          className="glass-card rounded-2xl p-6"
        >
          <h3 className="text-white font-semibold mb-4">Farm Health Radar</h3>
          <ResponsiveContainer width="100%" height={180}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#1e293b" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 9 }} />
              <Radar name="Farm" dataKey="A" stroke="#10b981" fill="#10b981" fillOpacity={0.2} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Disease Alerts + Yield Prediction */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Disease trend */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
          className="glass-card rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold">Disease Alert Trend</h3>
            <AlertTriangle className="w-4 h-4 text-amber-400" />
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={data.diseaseAlerts}>
              <XAxis dataKey="month" stroke="#475569" tick={{ fill: '#64748b', fontSize: 11 }} />
              <YAxis stroke="#475569" tick={{ fill: '#64748b', fontSize: 11 }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="alerts" name="Alerts" fill="#f59e0b" radius={[3, 3, 0, 0]} opacity={0.85} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Yield prediction */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }}
          className="glass-card rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold">AI Yield Predictions</h3>
            <Zap className="w-4 h-4 text-violet-400" />
          </div>
          <div className="space-y-3">
            {data.yieldPrediction.map(({ crop, predicted, actual }) => {
              const accuracy = Math.round((Math.min(actual, predicted) / Math.max(actual, predicted)) * 100)
              return (
                <div key={crop}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-slate-300 font-medium">{crop}</span>
                    <div className="flex gap-3">
                      <span className="text-violet-400">Pred: {predicted}t</span>
                      <span className="text-emerald-400">Act: {actual}t</span>
                      <span className="text-slate-400">{accuracy}% acc.</span>
                    </div>
                  </div>
                  <div className="h-2 bg-slate-700 rounded-full overflow-hidden relative">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(actual / 100) * 100}%` }}
                      transition={{ duration: 1 }}
                      className="h-2 rounded-full bg-gradient-to-r from-violet-500 to-emerald-500"
                    />
                  </div>
                </div>
              )
            })}
          </div>
          <div className="mt-4 p-3 rounded-xl bg-violet-500/5 border border-violet-500/20">
            <p className="text-violet-400 text-xs font-medium">🤖 AI models trained on 50,000+ Tamil Nadu farm datasets</p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
