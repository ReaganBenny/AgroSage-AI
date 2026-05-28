import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Bell, Sun, Moon, MapPin, Globe } from 'lucide-react'

const pageLabels = {
  '/dashboard': 'Farmer Dashboard',
  '/map': 'Farm Intelligence Map',
  '/disease': 'AI Crop Disease Detection',
  '/irrigation': 'Smart Irrigation Engine',
  '/assistant': 'Tamil Voice AI Assistant',
  '/schemes': 'Government Schemes',
  '/analytics': 'Analytics & Insights',
}

export default function TopBar() {
  const location = useLocation()
  const [darkMode, setDarkMode] = useState(true)
  const [lang, setLang] = useState('EN')

  return (
    <header className="glass border-b border-white/5 px-6 py-4 flex items-center justify-between">
      <div>
        <h2 className="text-white font-semibold text-lg">
          {pageLabels[location.pathname] || 'AgroSage AI'}
        </h2>
        <div className="flex items-center gap-1 text-slate-400 text-xs mt-0.5">
          <MapPin className="w-3 h-3" />
          <span>Coimbatore, Tamil Nadu · 11°N 76°E</span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Lang toggle */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => setLang(l => l === 'EN' ? 'தமிழ்' : 'EN')}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-medium transition-colors"
        >
          <Globe className="w-3.5 h-3.5" />
          {lang}
        </motion.button>

        {/* Dark mode */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => setDarkMode(d => !d)}
          className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 transition-colors"
        >
          {darkMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
        </motion.button>

        {/* Notifications */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          className="relative p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 transition-colors"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-emerald-400 ring-1 ring-[#0a0f1e]" />
        </motion.button>

        {/* Avatar */}
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-blue-500 flex items-center justify-center text-white text-xs font-bold">
          MR
        </div>
      </div>
    </header>
  )
}
