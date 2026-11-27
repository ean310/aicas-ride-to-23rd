import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// YouTube embedded music streams reject raw IP origins (127.0.0.1) with Error 153/UNPLAYABLE,
// whereas `localhost` plays full-length studio tracks cleanly. Auto-switch seamlessly:
if (typeof window !== 'undefined' && window.location.hostname === '127.0.0.1') {
  window.location.replace(
    window.location.href.replace('127.0.0.1', 'localhost')
  )
} else {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
