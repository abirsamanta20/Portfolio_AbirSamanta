import { useEffect, useRef, useState } from 'react'

const FLIGHT = 900 // ms, same as the `liftoff` animation in styles/to-top.css

// A small rocket that takes the page back to the hero.
export default function ToTop() {
  const [shown, setShown] = useState(false)
  const [launched, setLaunched] = useState(false)
  const start = useRef(0)

  useEffect(() => {
    let timer
    // Put the rocket back on its pad once the flight and the scroll are both over.
    const land = () => {
      clearTimeout(timer)
      timer = setTimeout(() => setLaunched(false), Math.max(0, start.current + FLIGHT - performance.now()))
    }
    const update = () => {
      setShown(scrollY > innerHeight * 0.6)
      if (scrollY < 4) land()
    }
    update()
    addEventListener('scroll', update, { passive: true })
    addEventListener('scrollend', land)
    return () => {
      clearTimeout(timer)
      removeEventListener('scroll', update)
      removeEventListener('scrollend', land)
    }
  }, [])

  const go = () => {
    start.current = performance.now()
    setLaunched(!matchMedia('(prefers-reduced-motion: reduce)').matches)
    scrollTo({ top: 0 })
    document.querySelector('.logo')?.focus({ preventScroll: true }) // the button is about to hide
  }

  return (
    <button className={`totop ${shown ? 'shown' : ''} ${launched ? 'launched' : ''}`} onClick={go} aria-label="Back to top">
      <svg viewBox="0 0 48 72" aria-hidden="true">
        <g className="flame">
          <path d="M15 49h18c0 9-5 13-9 21-4-8-9-12-9-21z" fill="#ff5263" />
          <path d="M19.500 49h9c0 5-2.500 7-4.500 11-2-4-4.500-6-4.500-11z" fill="#ffe0b8" />
        </g>
        <g stroke="#0e1a33" strokeWidth="2.500" strokeLinejoin="round">
          <path d="M12 31 3 42v12l11-6zM36 31l9 11v12l-11-6z" fill="#ff9e6d" />
          <path d="M24 2c9 7 13 18 13 29 0 7-1 13-3 19H14c-2-6-3-12-3-19C11 20 15 9 24 2z" fill="#fff" />
          <path d="M24 2c5 4 8.500 9 10.700 15H13.300C15.500 11 19 6 24 2z" fill="#ff9e6d" />
          <circle cx="24" cy="29" r="5.500" fill="#2350e8" />
        </g>
      </svg>
    </button>
  )
}
