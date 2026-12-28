import { useEffect, useState } from 'react'
import Converter from './Converter.jsx'
import Hero from './Hero.jsx'
import Impact from './Impact.jsx'
import Projects from './Projects.jsx'
import ToTop from './ToTop.jsx'
import { certifications, education, jobs, nav, profile, skills, ticker } from './data.js'

function usePageEffects(setActive) {
  useEffect(() => {
    // Fade sections in once, as they enter the screen.
    const seen = new IntersectionObserver(
      (list) => list.forEach((e) => {
        if (!e.isIntersecting) return
        e.target.classList.add('in')
        seen.unobserve(e.target)
      }),
      { rootMargin: '0px 0px -8% 0px' },
    )
    document.querySelectorAll('.reveal').forEach((el) => seen.observe(el))

    // Highlight the nav link of the section in the middle of the screen.
    const spy = new IntersectionObserver(
      (list) => list.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -54% 0px' },
    )
    document.querySelectorAll('section[id]').forEach((el) => spy.observe(el))

    // Colour fills grow from the point where the pointer enters or leaves.
    const origin = (e) => {
      const el = e.target.closest?.('.fill')
      if (!el || el.contains(e.relatedTarget)) return
      const b = el.getBoundingClientRect()
      el.style.setProperty('--x', `${e.clientX - b.x}px`)
      el.style.setProperty('--y', `${e.clientY - b.y}px`)
    }
    document.addEventListener('pointerover', origin)
    document.addEventListener('pointerout', origin)
    return () => {
      seen.disconnect()
      spy.disconnect()
      document.removeEventListener('pointerover', origin)
      document.removeEventListener('pointerout', origin)
    }
  }, [setActive])
}

function Nav({ active }) {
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

function Ticker() {
  const set = (hidden) => (
    <ul aria-hidden={hidden || undefined}>{ticker.map((t) => <li key={t}>{t}</li>)}</ul>
  )
  return <div className="ticker"><div>{set(false)}{set(true)}</div></div>
}

function Work() {
  return (
    <section className="band white" id="work">
      <div className="wrap">
        <h2 className="reveal">Experience</h2>
        {jobs.map((j) => (
          <article className="job" key={j.company}>
            <header className="reveal">
              <h3>{j.company}</h3>
              <p className="role">{j.role}</p>
              <p>{j.dates}</p>
              <p>{j.place}</p>
            </header>
            <ul>
              {j.groups.map(([title, text]) => (
                <li className="reveal" key={title}>
                  <div className="duty"><h4>{title}</h4><p>{text}</p></div>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section className="band navy" id="skills">
      <div className="wrap">
        <h2 className="reveal">What I work with</h2>
        <div className="skills">
          {skills.map((g) => (
            <div className="skillrow reveal" key={g.name}>
              <h3>{g.name}</h3>
              <ul>{g.items.map((s) => <li className="fill" key={s}>{s}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Education() {
  return (
    <section className="band sky" id="education">
      <div className="wrap">
        <h2 className="reveal">Education</h2>
        <ul className="edu">
          {education.map((e) => (
            <li className="reveal" key={e.title}>
              <div className="edurow">
                <strong>{e.grade}</strong>
                <div><h3>{e.title}</h3><p>{e.place}</p></div>
                <span>{e.dates}</span>
              </div>
            </li>
          ))}
        </ul>
        <h2 className="reveal second">Certifications</h2>
        <ul className="certs">
          {certifications.map((c) => (
            <li className={`reveal ${c.lead ? 'lead-cert' : ''}`} key={c.title}>
              <div className="cert"><h3>{c.title}</h3><p>{c.by}</p><p>{c.date}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Contact() {
  const [copied, setCopied] = useState('')
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied('Copied')
    } catch {
      setCopied('Copy blocked, select it above')
    }
    setTimeout(() => setCopied(''), 2200)
  }
  return (
    <section className="band blue contact" id="contact">
      <div className="wrap">
        <h2 className="reveal">Have something that needs testing?</h2>
        <a className="mail reveal" href={`mailto:${profile.email}`}>{profile.email}</a>
        <div className="row reveal">
          <a className="btn fill peach" href={`mailto:${profile.email}`}>Send an email</a>
          <button className="btn fill light" onClick={copy} aria-live="polite">{copied || 'Copy address'}</button>
        </div>
        <footer>
          <p>{profile.location}<br /><a href={profile.phoneHref}>{profile.phone}</a></p>
          <ul>
            <li><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
            <li><a href={profile.github} target="_blank" rel="noreferrer">GitHub</a></li>
            <li><a href={profile.leetcode} target="_blank" rel="noreferrer">LeetCode</a></li>
            <li><a href={profile.resume} download>Resume</a></li>
          </ul>
        </footer>
      </div>
    </section>
  )
}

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
        <Work />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <ToTop />
    </>
  )
}
