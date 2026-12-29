import { useEffect, useState } from 'react'
import { nav } from '../data.js'

export default function Nav({ active }) {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const esc = (e) => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', esc)
    return () => removeEventListener('keydown', esc)
  }, [])
  return (
    <header className={`nav ${open ? 'open' : ''}`}>
      <a className="logo" href="#top" onClick={() => setOpen(false)}>Abir Samanta</a>
      <button className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
        {open ? 'Close' : 'Menu'}
      </button>
      <nav id="menu" aria-label="Main">
        {nav.map(([id, label]) => (
          <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined} onClick={() => setOpen(false)}>{label}</a>
        ))}
      </nav>
      <div className="progress" aria-hidden="true" />
    </header>
  )
}
