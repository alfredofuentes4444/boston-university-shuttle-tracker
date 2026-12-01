import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import 'leaflet/dist/leaflet.css'
import BostonMap from './BostonMap.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BostonMap />
  </StrictMode>,
)
