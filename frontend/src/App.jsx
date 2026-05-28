import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import LandingPage from './pages/LandingPage'
import Dashboard from './pages/Dashboard'
import MapIntelligence from './pages/MapIntelligence'
import DiseaseDetection from './pages/DiseaseDetection'
import Irrigation from './pages/Irrigation'
import VoiceAssistant from './pages/VoiceAssistant'
import Schemes from './pages/Schemes'
import Analytics from './pages/Analytics'
import Layout from './components/Layout'

export default function App() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<LandingPage />} />
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/map" element={<MapIntelligence />} />
          <Route path="/disease" element={<DiseaseDetection />} />
          <Route path="/irrigation" element={<Irrigation />} />
          <Route path="/assistant" element={<VoiceAssistant />} />
          <Route path="/schemes" element={<Schemes />} />
          <Route path="/analytics" element={<Analytics />} />
        </Route>
      </Routes>
    </AnimatePresence>
  )
}
