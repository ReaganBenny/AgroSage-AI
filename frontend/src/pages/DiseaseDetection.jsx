import { useState, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Upload, Microscope, AlertTriangle, CheckCircle, Loader2,
  Droplets, Shield, Leaf, X, RefreshCw, Camera, Info
} from 'lucide-react'
import { analyzeCrop } from '../services/api'

const severityConfig = {
  High: { color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/30', ring: '#ef4444' },
  Medium: { color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/30', ring: '#f59e0b' },
  Low: { color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/30', ring: '#10b981' },
}

function ConfidenceMeter({ value }) {
  const color = value >= 85 ? '#10b981' : value >= 65 ? '#f59e0b' : '#ef4444'
  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 h-3 bg-slate-700 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="h-3 rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}88, ${color})` }}
        />
      </div>
      <span className="text-lg font-black" style={{ color }}>{value}%</span>
    </div>
  )
}

function ScanOverlay() {
  return (
    <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
      <div className="absolute inset-0 border-2 border-emerald-400/60 rounded-2xl" />
      <div className="scan-line bg-gradient-to-b from-emerald-400/60 to-transparent" />
      {/* Corner decorations */}
      {[
        'top-2 left-2 border-t-2 border-l-2',
        'top-2 right-2 border-t-2 border-r-2',
        'bottom-2 left-2 border-b-2 border-l-2',
        'bottom-2 right-2 border-b-2 border-r-2',
      ].map((cls, i) => (
        <div key={i} className={`absolute w-6 h-6 border-emerald-400 ${cls}`} />
      ))}
    </div>
  )
}

export default function DiseaseDetection() {
  const [image, setImage] = useState(null)
  const [imageUrl, setImageUrl] = useState(null)
  const [analyzing, setAnalyzing] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)
  const [dragging, setDragging] = useState(false)
  const fileRef = useRef(null)

  const handleFile = (file) => {
    if (!file?.type.startsWith('image/')) return
    setImage(file)
    setImageUrl(URL.createObjectURL(file))
    setResult(null)
    setError(null)
  }

  const handleDrop = useCallback((e) => {
    e.preventDefault()
    setDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }, [])

  const handleAnalyze = async () => {
    if (!image) return
    setAnalyzing(true)
    setError(null)
    try {
      const data = await analyzeCrop(image)
      setResult(data)
    } catch (e) {
      setError('Analysis failed. Please try again.')
    } finally {
      setAnalyzing(false)
    }
  }

  const reset = () => {
    setImage(null)
    setImageUrl(null)
    setResult(null)
    setError(null)
  }

  const severity = result ? severityConfig[result.severity] || severityConfig.Medium : null

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="glass-card rounded-2xl p-5 flex items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
          <Microscope className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-white font-bold text-lg">AI Crop Disease Detection</h2>
          <p className="text-slate-400 text-sm">Upload a leaf image for instant AI diagnosis powered by Gemini Vision</p>
        </div>
        <div className="ml-auto flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-emerald-400 text-xs font-medium">AI Ready</span>
        </div>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Upload Panel */}
        <div className="space-y-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            {!imageUrl ? (
              <div
                onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
                onDragLeave={() => setDragging(false)}
                onDrop={handleDrop}
                onClick={() => fileRef.current?.click()}
                className={`glass-card rounded-2xl p-10 flex flex-col items-center justify-center cursor-pointer transition-all min-h-[280px] ${
                  dragging ? 'border-emerald-400 bg-emerald-500/5' : 'hover:border-emerald-500/40'
                }`}
              >
                <div className="w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mb-5">
                  <Upload className="w-9 h-9 text-emerald-400" />
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">Upload Leaf Image</h3>
                <p className="text-slate-400 text-sm text-center mb-4">
                  Drag & drop or click to upload a clear photo of the affected leaf
                </p>
                <div className="flex gap-2 text-xs text-slate-500">
                  <span className="px-2 py-1 bg-white/5 rounded-lg">JPG</span>
                  <span className="px-2 py-1 bg-white/5 rounded-lg">PNG</span>
                  <span className="px-2 py-1 bg-white/5 rounded-lg">WEBP</span>
                </div>
                <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => handleFile(e.target.files[0])} />
              </div>
            ) : (
              <div className="relative rounded-2xl overflow-hidden glass-card min-h-[280px]">
                <img src={imageUrl} alt="Uploaded leaf" className="w-full h-72 object-cover" />
                {analyzing && <ScanOverlay />}
                <button
                  onClick={reset}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 flex items-center justify-center hover:bg-black/80 transition-colors z-10"
                >
                  <X className="w-4 h-4 text-white" />
                </button>
                {!analyzing && !result && (
                  <div className="absolute bottom-3 left-3 right-3">
                    <div className="glass rounded-xl px-3 py-2 text-xs text-slate-300 flex items-center gap-2">
                      <Camera className="w-3.5 h-3.5 text-emerald-400" />
                      Image ready for analysis
                    </div>
                  </div>
                )}
              </div>
            )}
          </motion.div>

          {/* Analyze Button */}
          <motion.button
            whileHover={{ scale: imageUrl && !analyzing ? 1.02 : 1 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleAnalyze}
            disabled={!imageUrl || analyzing}
            className={`w-full py-4 rounded-2xl font-semibold text-white flex items-center justify-center gap-3 transition-all ${
              !imageUrl ? 'bg-slate-700 cursor-not-allowed opacity-50' :
              analyzing ? 'bg-emerald-700 cursor-not-allowed' :
              'gradient-btn'
            }`}
          >
            {analyzing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Analyzing with AI...
              </>
            ) : (
              <>
                <Microscope className="w-5 h-5" />
                Analyze Disease
              </>
            )}
          </motion.button>

          {error && (
            <div className="flex items-center gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
              <AlertTriangle className="w-4 h-4 flex-shrink-0" />
              {error}
            </div>
          )}

          {/* Sample crops hint */}
          <div className="glass-card rounded-xl p-4">
            <p className="text-slate-400 text-xs mb-2 flex items-center gap-1">
              <Info className="w-3.5 h-3.5" /> Supported Crops
            </p>
            <div className="flex flex-wrap gap-2">
              {['🌾 Paddy', '🌿 Cotton', '🌻 Sunflower', '🥜 Groundnut', '🎋 Sugarcane', '🌽 Maize'].map(c => (
                <span key={c} className="text-xs px-2 py-1 bg-white/5 rounded-lg text-slate-300">{c}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Results Panel */}
        <div>
          <AnimatePresence mode="wait">
            {!result && !analyzing && (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="glass-card rounded-2xl p-8 flex flex-col items-center justify-center min-h-[400px] text-center"
              >
                <Leaf className="w-16 h-16 text-slate-600 mb-4" />
                <h3 className="text-slate-400 font-medium mb-2">Analysis Results</h3>
                <p className="text-slate-600 text-sm">Upload a leaf image and click Analyze to see AI diagnosis</p>
              </motion.div>
            )}

            {analyzing && (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="glass-card rounded-2xl p-8 flex flex-col items-center justify-center min-h-[400px] text-center"
              >
                <div className="relative mb-6">
                  <div className="w-20 h-20 rounded-full border-2 border-emerald-500/30 flex items-center justify-center">
                    <Loader2 className="w-10 h-10 text-emerald-400 animate-spin" />
                  </div>
                  <div className="absolute -inset-2 rounded-full border border-emerald-500/20 animate-ping" />
                </div>
                <h3 className="text-white font-semibold mb-2">AI Analysis in Progress</h3>
                <p className="text-slate-400 text-sm mb-4">Gemini Vision is analyzing your crop image...</p>
                <div className="space-y-1 text-xs text-slate-500">
                  {['Detecting leaf patterns...', 'Identifying disease markers...', 'Generating recommendations...'].map((s, i) => (
                    <motion.p key={s} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.8 }}>
                      {s}
                    </motion.p>
                  ))}
                </div>
              </motion.div>
            )}

            {result && !analyzing && (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4"
              >
                {/* Disease header */}
                <div className={`glass-card rounded-2xl p-5 border ${severity.border}`}>
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <p className="text-slate-400 text-xs mb-1">Detected Disease</p>
                      <h3 className="text-white font-black text-2xl">{result.name}</h3>
                      <p className="text-slate-400 text-sm">in <span className="text-emerald-400 font-medium">{result.crop}</span></p>
                    </div>
                    <div className={`px-3 py-1.5 rounded-xl text-sm font-bold border ${severity.color} ${severity.bg} ${severity.border}`}>
                      {result.severity} Severity
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-slate-400 text-xs">AI Confidence</span>
                    </div>
                    <ConfidenceMeter value={result.confidence} />
                  </div>
                </div>

                {/* Description */}
                <div className="glass-card rounded-2xl p-4">
                  <p className="text-slate-400 text-xs mb-2 flex items-center gap-1">
                    <Info className="w-3.5 h-3.5" /> About this Disease
                  </p>
                  <p className="text-slate-300 text-sm leading-relaxed">{result.description}</p>
                </div>

                {/* Treatment */}
                <div className="glass-card rounded-2xl p-4 border border-emerald-500/20 bg-emerald-500/5">
                  <p className="text-emerald-400 text-xs font-semibold mb-2 flex items-center gap-1">
                    <CheckCircle className="w-3.5 h-3.5" /> Treatment Recommendation
                  </p>
                  <p className="text-slate-200 text-sm leading-relaxed mb-3">{result.treatment}</p>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white/5 rounded-xl p-3">
                      <p className="text-slate-500 text-[10px] mb-1 flex items-center gap-1">
                        <Shield className="w-3 h-3" /> Pesticide
                      </p>
                      <p className="text-slate-200 text-xs font-medium">{result.pesticide}</p>
                    </div>
                    <div className="bg-white/5 rounded-xl p-3">
                      <p className="text-slate-500 text-[10px] mb-1 flex items-center gap-1">
                        <Droplets className="w-3 h-3" /> Water Advice
                      </p>
                      <p className="text-slate-200 text-xs font-medium">{result.waterAdvice}</p>
                    </div>
                  </div>
                </div>

                {/* Prevention */}
                <div className="glass-card rounded-2xl p-4 border border-blue-500/20 bg-blue-500/5">
                  <p className="text-blue-400 text-xs font-semibold mb-2 flex items-center gap-1">
                    <Shield className="w-3.5 h-3.5" /> Prevention Measures
                  </p>
                  <p className="text-slate-300 text-sm leading-relaxed">{result.prevention}</p>
                </div>

                {/* Retry */}
                <button
                  onClick={reset}
                  className="w-full py-3 rounded-xl border border-white/10 hover:border-emerald-500/30 text-slate-400 hover:text-white text-sm font-medium transition-all flex items-center justify-center gap-2"
                >
                  <RefreshCw className="w-4 h-4" />
                  Analyze Another Image
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
