import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { App } from './App'
import './styles.css'

// Some touch browsers show the :active press state only after a touch listener exists.
document.addEventListener('touchstart', () => {}, { passive: true })

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Re-measure scroll triggers after the web fonts load, so reveal points stay exact.
document.fonts?.ready.then(() => ScrollTrigger.refresh())
