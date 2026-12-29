import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { THEMES, applyTheme } from './components/theme'

// First paint already knows the device class and, on the home page, the home colour mode
const cl = document.body.classList
const startsMobile = document.documentElement.clientWidth < 768
if (startsMobile) cl.add('isMobile')
// phone and desktop layouts use different scroll engines, chosen at load: a
// window resized across the breakpoint reloads into the right one
let resizeTimer
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer)
  resizeTimer = setTimeout(() => {
    if ((document.documentElement.clientWidth < 768) !== startsMobile) window.location.reload()
  }, 300)
})
if (window.location.pathname === '/') cl.add('home-page', 'ultra-mode')
// saved theme, else aurora (the blue one) by default
let theme = null
try { theme = localStorage.getItem('theme') } catch { /* private mode */ }
if (!THEMES.some(t => t.id === theme)) theme = 'aurora'
applyTheme(theme, false)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
