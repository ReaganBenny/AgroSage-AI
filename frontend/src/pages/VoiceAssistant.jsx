import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Mic, MicOff, Send, Volume2, VolumeX, Loader2,
  MessageCircle, Leaf, Zap, RefreshCw, Languages
} from 'lucide-react'
import { sendChatMessage } from '../services/api'

const SAMPLE_QUESTIONS = [
  { text: 'நாளை மழை வருமா?', eng: 'Will it rain tomorrow?' },
  { text: 'நெல்லுக்கு எந்த உரம் போட வேண்டும்?', eng: 'What fertilizer for paddy?' },
  { text: 'என் பயிருக்கு எந்த நோய்?', eng: 'What disease is on my crop?' },
  { text: 'எவ்வளவு தண்ணீர் தேவை?', eng: 'How much water is needed?' },
  { text: 'அரசு திட்டங்கள் என்ன உண்டு?', eng: 'What government schemes are available?' },
]

function WaveformBars({ active }) {
  return (
    <div className="flex items-center justify-center gap-0.5 h-8">
      {Array.from({ length: 12 }).map((_, i) => (
        <div
          key={i}
          className={`w-1 rounded-full transition-all ${active ? 'bg-emerald-400' : 'bg-slate-600'}`}
          style={{
            height: active ? `${20 + Math.sin(i * 0.8) * 12}px` : '4px',
            animationDelay: `${i * 0.07}s`,
            animation: active ? 'wave 0.8s ease-in-out infinite' : 'none',
          }}
        />
      ))}
    </div>
  )
}

function ChatBubble({ msg, isLatest }) {
  const isUser = msg.role === 'user'
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      className={`flex ${isUser ? 'justify-end' : 'justify-start'} gap-3`}
    >
      {!isUser && (
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center flex-shrink-0 mt-1">
          <Leaf className="w-4 h-4 text-white" />
        </div>
      )}
      <div className={`max-w-[80%] ${isUser ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
        <div className={`rounded-2xl px-4 py-3 ${
          isUser
            ? 'bg-gradient-to-br from-emerald-600 to-emerald-700 text-white rounded-br-sm'
            : 'glass-card text-slate-200 rounded-bl-sm'
        }`}>
          {msg.text && <p className="text-sm leading-relaxed tamil-text">{msg.text}</p>}
          {msg.translation && (
            <p className="text-xs text-slate-400 mt-1 border-t border-white/10 pt-1">{msg.translation}</p>
          )}
          {msg.typing && (
            <div className="flex gap-1">
              {[0, 1, 2].map(i => (
                <motion.div key={i} className="w-2 h-2 rounded-full bg-emerald-400"
                  animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: i * 0.15 }} />
              ))}
            </div>
          )}
        </div>
        {msg.confidence && (
          <div className="flex items-center gap-1 text-[10px] text-slate-500 px-1">
            <Zap className="w-3 h-3 text-emerald-500" />
            AI confidence: {Math.round(msg.confidence * 100)}%
          </div>
        )}
        <span className="text-[10px] text-slate-600 px-1">{msg.time}</span>
      </div>
      {isUser && (
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center flex-shrink-0 mt-1 text-white text-xs font-bold">
          M
        </div>
      )}
    </motion.div>
  )
}

export default function VoiceAssistant() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'வணக்கம்! நான் AgroSage AI உதவியாளர். உங்கள் வயல் பற்றிய எந்த கேள்வியையும் கேளுங்கள்!',
      translation: 'Hello! I am AgroSage AI assistant. Ask me anything about your farm!',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ])
  const [input, setInput] = useState('')
  const [recording, setRecording] = useState(false)
  const [sending, setSending] = useState(false)
  const [muted, setMuted] = useState(false)
  const [lang, setLang] = useState('ta')
  const bottomRef = useRef(null)
  const inputRef = useRef(null)
  const recognitionRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const getTime = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

  async function handleSend(text) {
    const msgText = text || input.trim()
    if (!msgText || sending) return

    setInput('')
    setSending(true)

    const userMsg = { role: 'user', text: msgText, time: getTime() }
    const typingMsg = { role: 'assistant', typing: true, time: '' }

    setMessages(prev => [...prev, userMsg, typingMsg])

    const response = await sendChatMessage(msgText, lang)

    setMessages(prev => {
      const filtered = prev.filter(m => !m.typing)
      return [...filtered, {
        role: 'assistant',
        text: response.text,
        translation: response.translation,
        confidence: response.confidence,
        time: getTime(),
      }]
    })

    if (!muted && 'speechSynthesis' in window && response.translation) {
      const utter = new SpeechSynthesisUtterance(response.translation)
      utter.lang = 'en-US'
      utter.rate = 0.9
      window.speechSynthesis.speak(utter)
    }

    setSending(false)
  }

  function toggleRecording() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SpeechRecognition) {
      const demoQueries = SAMPLE_QUESTIONS.map(q => q.text)
      const picked = demoQueries[Math.floor(Math.random() * demoQueries.length)]
      setInput(picked)
      return
    }

    if (recording) {
      recognitionRef.current?.stop()
      setRecording(false)
      return
    }

    const recognition = new SpeechRecognition()
    recognition.lang = lang === 'ta' ? 'ta-IN' : 'en-IN'
    recognition.interimResults = false
    recognition.onresult = (e) => {
      const transcript = e.results[0][0].transcript
      setInput(transcript)
      setRecording(false)
    }
    recognition.onerror = () => setRecording(false)
    recognition.onend = () => setRecording(false)
    recognitionRef.current = recognition
    recognition.start()
    setRecording(true)
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="max-w-4xl mx-auto flex flex-col h-[calc(100vh-180px)]">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="glass-card rounded-2xl p-5 flex items-center gap-4 mb-4 flex-shrink-0"
      >
        <div className="relative">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
            <MessageCircle className="w-6 h-6 text-white" />
          </div>
          <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-400 flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
          </div>
        </div>
        <div>
          <h2 className="text-white font-bold text-lg">Tamil Voice AI Assistant</h2>
          <p className="text-slate-400 text-sm">Ask in Tamil or English — AI responds with context</p>
        </div>
        <div className="ml-auto flex items-center gap-3">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setLang(l => l === 'ta' ? 'en' : 'ta')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-medium transition-colors"
          >
            <Languages className="w-3.5 h-3.5" />
            {lang === 'ta' ? 'தமிழ்' : 'English'}
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setMuted(m => !m)}
            className={`p-2 rounded-xl transition-colors ${muted ? 'bg-red-500/10 text-red-400' : 'bg-white/5 text-slate-300 hover:bg-white/10'}`}
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setMessages(prev => [prev[0]])}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
          </motion.button>
        </div>
      </motion.div>

      {/* Sample questions */}
      <div className="flex flex-wrap gap-2 mb-4 flex-shrink-0">
        {SAMPLE_QUESTIONS.map(({ text, eng }) => (
          <motion.button
            key={text}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => handleSend(text)}
            className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-emerald-500/10 hover:border-emerald-500/30 border border-white/5 text-slate-300 text-xs transition-all"
            title={eng}
          >
            {text}
          </motion.button>
        ))}
      </div>

      {/* Chat window */}
      <div className="flex-1 glass-card rounded-2xl p-5 overflow-y-auto space-y-4 mb-4">
        {messages.map((msg, i) => (
          <ChatBubble key={i} msg={msg} isLatest={i === messages.length - 1} />
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Input area */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="glass-card rounded-2xl p-4 flex-shrink-0"
      >
        {/* Waveform */}
        {recording && (
          <div className="mb-3 flex items-center gap-3">
            <WaveformBars active={recording} />
            <span className="text-emerald-400 text-xs font-medium animate-pulse">Recording in {lang === 'ta' ? 'Tamil' : 'English'}...</span>
          </div>
        )}

        <div className="flex items-end gap-3">
          {/* Voice button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleRecording}
            className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all flex-shrink-0 ${
              recording
                ? 'bg-red-500 text-white pulse-ring ring-2 ring-red-500/50'
                : 'bg-gradient-to-br from-emerald-500 to-teal-500 text-white hover:shadow-lg hover:shadow-emerald-500/30'
            }`}
          >
            {recording ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          </motion.button>

          {/* Text input */}
          <div className="flex-1 relative">
            <textarea
              ref={inputRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={lang === 'ta' ? 'உங்கள் கேள்வியை இங்கே தட்டச்சு செய்யுங்கள்...' : 'Type your farming question here...'}
              rows={1}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-emerald-500/50 resize-none tamil-text"
              style={{ minHeight: '48px', maxHeight: '120px' }}
            />
          </div>

          {/* Send button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => handleSend()}
            disabled={!input.trim() || sending}
            className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all flex-shrink-0 ${
              input.trim() && !sending
                ? 'bg-gradient-to-br from-blue-500 to-blue-600 text-white hover:shadow-lg hover:shadow-blue-500/30'
                : 'bg-slate-700 text-slate-500 cursor-not-allowed'
            }`}
          >
            {sending ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
          </motion.button>
        </div>
      </motion.div>
    </div>
  )
}
