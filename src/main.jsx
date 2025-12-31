import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { suppressBrowserWarnings } from './utils/consoleFilter'
import './index.css'
import App from './App.jsx'

// Suppress browser privacy warnings before anything else
suppressBrowserWarnings();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
