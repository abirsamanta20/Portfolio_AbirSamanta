import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/archivo/wdth.css'
import '@fontsource-variable/fraunces/opsz.css'
import '@fontsource-variable/fraunces/opsz-italic.css'
import './styles/index.css'
import App from './App.jsx'

// Every load and refresh opens at the hero, even after scrolling down or following a menu link.
history.scrollRestoration = 'manual'
if (location.hash) history.replaceState(null, '', location.pathname + location.search)
scrollTo({ top: 0, behavior: 'instant' })

const start = () =>
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )

// Wait briefly for the display font so the opening animation never swaps fonts midway.
Promise.race([
  Promise.all([document.fonts.load('650 1em "Fraunces Variable"', 'Abir'), document.fonts.load('italic 560 1em "Fraunces Variable"', 'QA')]),
  new Promise((done) => setTimeout(done, 1200)),
]).then(start, start)
