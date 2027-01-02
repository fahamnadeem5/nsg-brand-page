import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { App } from './App'
import './styles.css'

// Some touch browsers show the :active press state only after a touch listener exists.
document.addEventListener('touchstart', () => {}, { passive: true })

// On phones the address bar hides and shows while scrolling and fires a resize
// each time. Do not re-measure every scroll trigger on those small resizes;
// that caused a refresh and a jump in the middle of a scroll.
ScrollTrigger.config({ ignoreMobileResize: true })

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Re-measure scroll triggers after the web fonts load, so reveal points stay exact.
document.fonts?.ready.then(() => ScrollTrigger.refresh())
