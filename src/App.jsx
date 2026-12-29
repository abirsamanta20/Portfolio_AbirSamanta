import { useState } from 'react'
import Nav from './components/Nav.jsx'
import Ticker from './components/Ticker.jsx'
import ToTop from './components/ToTop.jsx'
import { usePageEffects } from './hooks/usePageEffects.js'
import Contact from './sections/Contact.jsx'
import Converter from './sections/Converter.jsx'
import Education from './sections/Education.jsx'
import Experience from './sections/Experience.jsx'
import Hero from './sections/hero/Hero.jsx'
import Impact from './sections/Impact.jsx'
import Projects from './sections/Projects.jsx'
import Skills from './sections/Skills.jsx'

export default function App() {
  const [active, setActive] = useState('top')
  usePageEffects(setActive)
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav active={active} />
      <main id="main">
        <Hero />
        <Ticker />
        <Impact />
        <Converter />
        <Experience />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <ToTop />
    </>
  )
}
