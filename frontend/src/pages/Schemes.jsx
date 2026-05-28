import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  FileText, Search, Filter, ExternalLink, CheckCircle,
  MapPin, Calendar, IndianRupee, Tag, ChevronDown, ChevronUp
} from 'lucide-react'
import { mockSchemes } from '../data/mockData'

const CATEGORIES = ['All', 'Income Support', 'Crop Insurance', 'Irrigation Support', 'Credit Support', 'Soil Management', 'Technology']

const colorMap = {
  green: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/20' },
  blue: { bg: 'bg-blue-500/10', text: 'text-blue-400', border: 'border-blue-500/20' },
  cyan: { bg: 'bg-cyan-500/10', text: 'text-cyan-400', border: 'border-cyan-500/20' },
  purple: { bg: 'bg-purple-500/10', text: 'text-purple-400', border: 'border-purple-500/20' },
  orange: { bg: 'bg-orange-500/10', text: 'text-orange-400', border: 'border-orange-500/20' },
  emerald: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/20' },
}

function SchemeCard({ scheme, index }) {
  const [expanded, setExpanded] = useState(false)
  const c = colorMap[scheme.color] || colorMap.green

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
      className={`glass-card rounded-2xl overflow-hidden border ${c.border}`}
    >
      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className={`text-xs px-2 py-0.5 rounded-full ${c.bg} ${c.text} font-medium`}>
                {scheme.category}
              </span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 font-medium">
                {scheme.status}
              </span>
            </div>
            <h3 className="text-white font-bold text-base">{scheme.name}</h3>
          </div>
          <div className={`text-right flex-shrink-0 p-2 rounded-xl ${c.bg}`}>
            <p className={`text-sm font-black ${c.text}`}>{scheme.benefit}</p>
          </div>
        </div>

        <p className="text-slate-400 text-sm leading-relaxed mb-4">{scheme.description}</p>

        {/* Info row */}
        <div className="grid grid-cols-2 gap-2 mb-4">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
            <span className="truncate">{scheme.eligibility}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <MapPin className="w-3.5 h-3.5 text-blue-400" />
            <span className="truncate">{scheme.district}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Calendar className="w-3.5 h-3.5 text-purple-400" />
            <span>{scheme.deadline}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <IndianRupee className="w-3.5 h-3.5 text-amber-400" />
            <span>{scheme.benefit}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex-1 py-2.5 rounded-xl gradient-btn text-white text-xs font-semibold flex items-center justify-center gap-1.5"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Apply Now
          </motion.button>
          <button
            onClick={() => setExpanded(!expanded)}
            className="px-3 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 transition-colors"
          >
            {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>

        {/* Expanded */}
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mt-4 pt-4 border-t border-white/5"
          >
            <h4 className="text-white text-xs font-semibold mb-2">How to Apply:</h4>
            <ol className="space-y-1.5 text-slate-400 text-xs">
              <li className="flex gap-2"><span className="text-emerald-400 font-bold">1.</span> Visit your nearest agriculture office or PM-KISAN portal</li>
              <li className="flex gap-2"><span className="text-emerald-400 font-bold">2.</span> Bring Aadhaar card, land records (patta), and bank passbook</li>
              <li className="flex gap-2"><span className="text-emerald-400 font-bold">3.</span> Fill application form with field officer assistance</li>
              <li className="flex gap-2"><span className="text-emerald-400 font-bold">4.</span> Track application status via SMS or online portal</li>
            </ol>
            <div className="mt-3 p-2 rounded-lg bg-blue-500/5 border border-blue-500/20">
              <p className="text-blue-400 text-[10px]">📞 Helpline: 1800-180-1551 (Toll Free) | District Agricultural Office</p>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}

export default function Schemes() {
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')

  const filtered = mockSchemes.filter(s => {
    const matchCat = category === 'All' || s.category === category
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.description.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="glass-card rounded-2xl p-5 flex flex-wrap items-center gap-4"
      >
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
          <FileText className="w-6 h-6 text-white" />
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="text-white font-bold text-lg">Government Schemes</h2>
          <p className="text-slate-400 text-sm">Subsidies, insurance, and support programs for Tamil Nadu farmers</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/20">
          <Tag className="w-4 h-4 text-amber-400" />
          <span className="text-amber-400 text-xs font-medium">{filtered.length} Active Schemes</span>
        </div>
      </motion.div>

      {/* Search + Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search schemes..."
            className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-emerald-500/50"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {CATEGORIES.map(cat => (
            <motion.button
              key={cat}
              whileTap={{ scale: 0.95 }}
              onClick={() => setCategory(cat)}
              className={`whitespace-nowrap px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                category === cat
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                  : 'bg-white/5 text-slate-400 hover:bg-white/10 border border-white/5'
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Schemes grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {filtered.map((scheme, i) => (
          <SchemeCard key={scheme.id} scheme={scheme} index={i} />
        ))}
        {filtered.length === 0 && (
          <div className="md:col-span-2 glass-card rounded-2xl p-12 text-center">
            <FileText className="w-12 h-12 text-slate-600 mx-auto mb-4" />
            <p className="text-slate-400">No schemes found matching your criteria</p>
          </div>
        )}
      </div>

      {/* Info banner */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
        className="glass-card rounded-2xl p-5 border border-blue-500/20 bg-blue-500/5"
      >
        <h3 className="text-white font-semibold mb-2 flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-blue-400" />
          How AgroSage Helps You Access Schemes
        </h3>
        <p className="text-slate-400 text-sm leading-relaxed">
          Our AI analyzes your farm profile (location, crop type, land size) to automatically match you with eligible schemes.
          We send reminders before deadlines and guide you through the application process in Tamil.
        </p>
      </motion.div>
    </div>
  )
}
