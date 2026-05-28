import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Leaf, Mic, Map, Microscope, Droplets, ChevronRight,
  CloudRain, TrendingUp, Shield, Zap, Users, Award, Star, ArrowRight
} from 'lucide-react'

const PARTICLES = Array.from({ length: 25 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 6 + 2,
  delay: Math.random() * 4,
  duration: Math.random() * 4 + 4,
  color: i % 3 === 0 ? '#10b981' : i % 3 === 1 ? '#3b82f6' : '#6366f1',
}))

const features = [
  {
    icon: Microscope,
    title: 'AI Crop Disease Detection',
    titleTa: 'AI நோய் கண்டறிதல்',
    desc: 'Upload a leaf photo and get instant AI diagnosis with treatment recommendations.',
    color: 'from-emerald-500 to-teal-500',
    glow: 'rgba(16,185,129,0.3)',
    path: '/disease',
  },
  {
    icon: Map,
    title: 'Farm Intelligence Map',
    titleTa: 'வயல் நுண்ணறிவு வரைபடம்',
    desc: 'Interactive Google Maps with weather overlays, crop suitability heatmaps, and nearby services.',
    color: 'from-blue-500 to-cyan-500',
    glow: 'rgba(59,130,246,0.3)',
    path: '/map',
  },
  {
    icon: Droplets,
    title: 'Smart Irrigation Engine',
    titleTa: 'நீர்ப்பாசன அறிவுரை',
    desc: 'AI-powered water management that saves up to 35% water with precision scheduling.',
    color: 'from-cyan-500 to-blue-500',
    glow: 'rgba(6,182,212,0.3)',
    path: '/irrigation',
  },
  {
    icon: Mic,
    title: 'Tamil Voice Assistant',
    titleTa: 'தமிழ் குரல் உதவியாளர்',
    desc: 'Ask farming questions in Tamil. Get spoken AI answers powered by Gemini.',
    color: 'from-purple-500 to-pink-500',
    glow: 'rgba(168,85,247,0.3)',
    path: '/assistant',
  },
]

const stats = [
  { value: '50,000+', label: 'Farmers Helped', icon: Users, color: 'text-emerald-400' },
  { value: '94%', label: 'Disease Accuracy', icon: Microscope, color: 'text-blue-400' },
  { value: '35%', label: 'Water Savings', icon: Droplets, color: 'text-cyan-400' },
  { value: '28', label: 'Districts Covered', icon: Map, color: 'text-purple-400' },
]

const testimonials = [
  {
    name: 'Murugan R.',
    village: 'Pollachi, Coimbatore',
    text: 'AgroSage detected rice blast early and saved my entire paddy crop. Incredible AI!',
    textTa: 'என் நெல் பயிரை காப்பாற்றியது AgroSage!',
    rating: 5,
  },
  {
    name: 'Selvi K.',
    village: 'Dindigul',
    text: 'The irrigation advisor reduced my water bill by 40%. Tamil voice assistant is amazing!',
    textTa: 'நீர் செலவு 40% குறைந்தது. அருமை!',
    rating: 5,
  },
  {
    name: 'Arumugam T.',
    village: 'Thanjavur',
    text: 'Government scheme finder helped me get ₹45,000 in subsidies I never knew existed.',
    textTa: '₹45,000 மானியம் கிடைத்தது!',
    rating: 5,
  },
]

export default function LandingPage() {
  const navigate = useNavigate()
  const [heroVisible, setHeroVisible] = useState(false)

  useEffect(() => {
    setHeroVisible(true)
  }, [])

  return (
    <div className="min-h-screen bg-[#0a0f1e] overflow-x-hidden">
      {/* Navbar */}
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5 px-6 py-4"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-blue-500 flex items-center justify-center">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <span className="text-white font-bold text-xl">AgroSage <span className="text-emerald-400">AI</span></span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-slate-400 text-sm">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#impact" className="hover:text-white transition-colors">Impact</a>
            <a href="#testimonials" className="hover:text-white transition-colors">Stories</a>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/dashboard')}
            className="gradient-btn text-white font-semibold px-5 py-2 rounded-xl text-sm"
          >
            Start Farming Smart
          </motion.button>
        </div>
      </motion.nav>

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0f1e] via-[#0d1929] to-[#0a0f1e]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_50%,rgba(16,185,129,0.15),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_30%,rgba(59,130,246,0.12),transparent_60%)]" />

        {/* Particles */}
        {PARTICLES.map((p) => (
          <div
            key={p.id}
            className="particle"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
            }}
          />
        ))}

        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm font-medium mb-8">
              <Zap className="w-4 h-4" />
              Powered by Gemini AI · Tamil Nadu's #1 Smart Farming Platform
            </div>

            <h1 className="text-5xl md:text-7xl font-black text-white leading-tight mb-6">
              AI for{' '}
              <span className="gradient-text">Smart Farming</span>
              <br />
              <span className="tamil-text text-3xl md:text-5xl text-slate-300">தமிழ்நாடு விவசாயிகளுக்காக</span>
            </h1>

            <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
              Detect crop diseases instantly, optimize irrigation, get AI advice in Tamil,
              and access real-time farm intelligence — all in one platform.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(16,185,129,0.4)' }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/dashboard')}
                className="gradient-btn text-white font-bold px-8 py-4 rounded-2xl text-lg flex items-center gap-3 justify-center"
              >
                <Leaf className="w-5 h-5" />
                Start Smart Farming
                <ArrowRight className="w-5 h-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/disease')}
                className="px-8 py-4 rounded-2xl text-lg font-semibold text-white border border-white/20 hover:border-emerald-400/50 hover:bg-white/5 transition-all flex items-center gap-3 justify-center"
              >
                <Microscope className="w-5 h-5 text-emerald-400" />
                Try Disease Detection
              </motion.button>
            </div>
          </motion.div>

          {/* Hero dashboard preview */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mt-20 relative"
          >
            <div className="glass-card rounded-3xl p-1 max-w-4xl mx-auto glow-green">
              <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-slate-900 to-slate-800 p-6">
                <div className="grid grid-cols-3 gap-4 mb-4">
                  {[
                    { label: 'Crop Health', value: '82%', color: 'text-emerald-400', bg: 'from-emerald-500/20 to-emerald-500/5' },
                    { label: 'Soil Moisture', value: '61%', color: 'text-blue-400', bg: 'from-blue-500/20 to-blue-500/5' },
                    { label: 'Next Rain', value: '2 Days', color: 'text-cyan-400', bg: 'from-cyan-500/20 to-cyan-500/5' },
                  ].map((card) => (
                    <div key={card.label} className={`rounded-xl bg-gradient-to-br ${card.bg} p-4 border border-white/5`}>
                      <p className="text-slate-400 text-xs mb-1">{card.label}</p>
                      <p className={`text-2xl font-bold ${card.color}`}>{card.value}</p>
                    </div>
                  ))}
                </div>
                <div className="rounded-xl bg-gradient-to-r from-emerald-500/10 to-blue-500/10 border border-white/5 p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-emerald-400 text-xs font-medium">AI Insight Active</span>
                  </div>
                  <p className="text-white text-sm">Soil moisture 14% below optimal. Schedule irrigation in 18 hours for maximum paddy yield.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section id="impact" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {stats.map(({ value, label, icon: Icon, color }) => (
              <div key={label} className="glass-card rounded-2xl p-6 text-center">
                <Icon className={`w-8 h-8 ${color} mx-auto mb-3`} />
                <div className={`text-4xl font-black ${color} mb-1`}>{value}</div>
                <div className="text-slate-400 text-sm">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
              Everything a Farmer Needs
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              From AI disease diagnosis to government schemes — powered by the latest AI technology, designed for Tamil Nadu.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {features.map(({ icon: Icon, title, titleTa, desc, color, glow, path }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                onClick={() => navigate(path)}
                className="glass-card rounded-2xl p-6 cursor-pointer"
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center mb-5`}
                  style={{ boxShadow: `0 8px 24px ${glow}` }}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-white font-bold text-xl mb-1">{title}</h3>
                <p className="text-emerald-400/70 text-sm tamil-text mb-3">{titleTa}</p>
                <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
                <div className="flex items-center gap-1 text-emerald-400 text-sm font-medium mt-4">
                  Learn more <ChevronRight className="w-4 h-4" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 px-6 bg-gradient-to-b from-transparent to-[#050810]">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-black text-white mb-4">Farmer Success Stories</h2>
            <p className="text-slate-400">Real impact from Tamil Nadu's farming communities</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map(({ name, village, text, textTa, rating }, i) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card rounded-2xl p-6"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-slate-300 text-sm leading-relaxed mb-3">"{text}"</p>
                <p className="text-emerald-400 text-xs tamil-text mb-4">"{textTa}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-blue-500 flex items-center justify-center text-white text-xs font-bold">
                    {name[0]}
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold">{name}</p>
                    <p className="text-slate-500 text-xs">{village}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-12 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-blue-500/10" />
            <div className="relative z-10">
              <Award className="w-16 h-16 text-emerald-400 mx-auto mb-6" />
              <h2 className="text-4xl font-black text-white mb-4">
                Transform Your Farm Today
              </h2>
              <p className="text-slate-400 mb-8 text-lg">
                Join 50,000+ Tamil Nadu farmers using AI to grow smarter, save water, and earn more.
              </p>
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(16,185,129,0.4)' }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/dashboard')}
                className="gradient-btn text-white font-bold px-10 py-4 rounded-2xl text-lg inline-flex items-center gap-3"
              >
                <Leaf className="w-5 h-5" />
                Start Smart Farming — Free
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-blue-500 flex items-center justify-center">
              <Leaf className="w-4 h-4 text-white" />
            </div>
            <span className="text-white font-bold">AgroSage AI</span>
          </div>
          <p className="text-slate-500 text-sm">© 2025 AgroSage AI. Built for Tamil Nadu Farmers.</p>
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-emerald-400" />
            <span className="text-slate-500 text-xs">Data Privacy Protected</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
