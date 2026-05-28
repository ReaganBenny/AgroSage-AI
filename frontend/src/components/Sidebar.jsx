import { NavLink, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  LayoutDashboard, Map, Microscope, Droplets,
  MessageCircle, FileText, BarChart3, Leaf, ChevronRight, Home
} from 'lucide-react'

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', labelTa: 'டாஷ்போர்டு' },
  { to: '/map', icon: Map, label: 'Farm Map', labelTa: 'வயல் வரைபடம்' },
  { to: '/disease', icon: Microscope, label: 'Disease Detection', labelTa: 'நோய் கண்டறிதல்' },
  { to: '/irrigation', icon: Droplets, label: 'Irrigation', labelTa: 'நீர்ப்பாசனம்' },
  { to: '/assistant', icon: MessageCircle, label: 'AI Assistant', labelTa: 'AI உதவியாளர்' },
  { to: '/schemes', icon: FileText, label: 'Schemes', labelTa: 'திட்டங்கள்' },
  { to: '/analytics', icon: BarChart3, label: 'Analytics', labelTa: 'பகுப்பாய்வு' },
]

export default function Sidebar() {
  const navigate = useNavigate()
  return (
    <motion.aside
      initial={{ x: -280 }}
      animate={{ x: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="w-64 glass border-r border-white/5 flex flex-col"
    >
      {/* Logo */}
      <div className="p-6 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-blue-500 flex items-center justify-center glow-green">
            <Leaf className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-white font-bold text-lg leading-tight">AgroSage</h1>
            <p className="text-emerald-400 text-xs font-medium">AI Farming Platform</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {navItems.map(({ to, icon: Icon, label, labelTa }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `sidebar-item flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                isActive
                  ? 'active text-emerald-400 bg-emerald-500/10'
                  : 'text-slate-400 hover:text-white'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-emerald-400' : ''}`} />
                <div className="flex-1 min-w-0">
                  <div className="truncate">{label}</div>
                  <div className="text-[10px] opacity-60 tamil-text truncate">{labelTa}</div>
                </div>
                {isActive && <ChevronRight className="w-3 h-3 text-emerald-400" />}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-white/5 space-y-3">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => navigate('/')}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 hover:bg-emerald-500/10 hover:border-emerald-500/30 border border-white/5 text-slate-400 hover:text-emerald-400 transition-all text-sm font-medium"
        >
          <Home className="w-4 h-4" />
          Back to Home
        </motion.button>
        <div className="glass-card rounded-xl p-3">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs text-emerald-400 font-medium">AI System Online</span>
          </div>
          <p className="text-xs text-slate-500">Gemini AI · Weather API · Maps</p>
        </div>
      </div>

    </motion.aside>
  )
}
