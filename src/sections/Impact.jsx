import { useEffect, useRef, useState } from 'react'
import { impact, jobs } from '../data.js'
import { duration, months, years } from '../utils/time.js'

// Counts up once, the first time it scrolls into view.
function Count({ to, from = 0 }) {
  const [n, setN] = useState(to)
  const ref = useRef(null)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const watch = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      watch.disconnect()
      const begin = performance.now()
      const step = (now) => {
        const p = Math.min((now - begin) / 1400, 1)
        setN(Math.round(from + (to - from) * (1 - (1 - p) ** 4)))
        if (p < 1) frame = requestAnimationFrame(step)
      }
      frame = requestAnimationFrame(step)
    }, { threshold: 0.4 })
    watch.observe(ref.current)
    return () => { watch.disconnect(); cancelAnimationFrame(frame) }
  }, [to, from])
  return <span ref={ref}><span className="sr">{to}</span><span aria-hidden="true">{n}</span></span>
}

// The drawings build themselves on scroll and react on hover (see .scene in styles/impact.css).
const ART = {
  web: (
    <svg viewBox="0 0 240 160">
      <rect x="34" y="20" width="172" height="150" rx="12" fill="#0e1a33" />
      <circle cx="48" cy="33" r="3.500" fill="#a9d3ff" /><circle cx="59" cy="33" r="3.500" fill="#a9d3ff" /><circle cx="70" cy="33" r="3.500" fill="#a9d3ff" />
      <path d="M34 46h172v124H34z" fill="#fff" />
      <rect className="block" x="46" y="57" width="84" height="46" rx="6" fill="#2350e8" />
      <g className="block"><path d="M142 63h50M142 77h50M142 91h30" stroke="#0e1a33" strokeWidth="6" strokeLinecap="round" /></g>
      <rect className="block" x="46" y="113" width="44" height="60" rx="6" fill="#ff9e6d" />
      <rect className="block" x="98" y="113" width="44" height="60" rx="6" fill="#a9d3ff" />
      <rect className="block" x="150" y="113" width="44" height="60" rx="6" fill="#0e1a33" />
    </svg>
  ),
  ui: (
    <svg viewBox="0 0 240 160">
      <path d="M52 12v136M188 12v136" stroke="#ff9e6d" strokeWidth="2" strokeDasharray="5 6" />
      <rect x="52" y="24" width="136" height="30" rx="8" fill="#fff" />
      <rect x="52" y="64" width="136" height="30" rx="8" fill="#fff" />
      <g className="fix"><rect className="face" x="52" y="106" width="136" height="36" rx="10" /><path d="m109 124 8 8 15-16" fill="none" stroke="#0e1a33" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></g>
    </svg>
  ),
  email: (
    <svg viewBox="0 0 240 160">
      <path d="M50 78 120 26l70 52v92H50z" fill="#2350e8" />
      <g className="letter">
        <rect x="64" y="24" width="112" height="124" rx="8" fill="#fff" />
        <rect x="76" y="36" width="88" height="26" rx="5" fill="#2350e8" />
        <path d="M78 74h84M78 87h56" stroke="#0e1a33" strokeWidth="5" strokeLinecap="round" />
      </g>
      <path d="m50 80 70 48 70-48v90H50z" fill="#fff" />
      <path d="m50 80 70 48 70-48" fill="none" stroke="#0e1a33" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  ),
}

const [asp, gb] = impact.career
const length = (job) => duration(months(job.from, job.to))

function Timeline() {
  return (
    <ol className="timeline reveal">
      {[asp, gb].map((job, i) => (
        <li key={job.company}>
          <a href={i ? '#gb-tech' : '#asp-ol'}>
            <i aria-hidden="true" />
            <strong>{job.company}</strong>
            <span>{length(job)}{job.to ? '' : ' and counting'}</span>
          </a>
        </li>
      ))}
    </ol>
  )
}

// The company column. It stays in view while its results scroll past.
function Company({ job }) {
  const more = jobs.find((j) => j.company.startsWith(job.company))
  return (
    <header className="company">
      <div className="reveal">
        <h3>{job.company}</h3>
        <p className="role">{job.role}</p>
        <p>{more.dates}</p>
        <p>{more.place}</p>
        {more.about && <p className="about">{more.about}</p>}
      </div>
    </header>
  )
}

function Result({ value, title, text, children }) {
  return (
    <li className="result reveal">
      <p className="num">{value}</p>
      <div>
        <h4>{title}</h4>
        <p>{text}</p>
        {children}
      </div>
    </li>
  )
}

function GbTech() {
  const { before, now, text } = impact.milestone
  return (
    <div className="chapter wrap" id="gb-tech">
      <Company job={gb} />
      <ul className="results">
        <Result value={<><Count to={impact.bugs} />+</>} title="Bugs found in the first 6 months" text="One dot for every bug, each documented in Jira.">
          <div className="dots" aria-hidden="true">
            {Array.from({ length: impact.bugs }, (_, i) => <i key={i} style={{ '--n': (i % 50) + Math.floor(i / 50) }} />)}
          </div>
        </Result>
        <Result value={<><Count from={before} to={now} />%</>} title={`Up from ${before}%`} text={text}>
          <div className="meterbar" aria-hidden="true" style={{ '--before': `${before}%`, '--now': `${now}%`, '--from': before / now }}>
            <div><i /><b /></div>
            <span>{before}% before</span><span>{now}% now</span>
          </div>
        </Result>
        <Result value={<Count to={impact.websites + impact.portals} />} title={`${impact.websites} websites and ${impact.portals} portal`} text="Full functionality handled on each one, including the admin and member sides of the portal.">
          <div className="portals" aria-hidden="true">
            {Array.from({ length: impact.websites + impact.portals }, (_, i) => (
              <svg key={i} viewBox="0 0 96 64" style={{ '--n': i }}>
                <rect width="96" height="64" rx="8" fill="#1c2c50" />
                <circle cx="11" cy="10" r="2.500" fill="#a9d3ff" /><circle cx="20" cy="10" r="2.500" fill="#a9d3ff" />
                <path d="M0 19h96" stroke="#070707" strokeWidth="2" />
                <path className="tick" pathLength="1" d="m36 42 9 9 17-19" fill="none" stroke="#ff9e6d" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ))}
          </div>
        </Result>
      </ul>
      <div className="process reveal">
        <h4>How I take a release from requirement to report</h4>
        <ol>
          {impact.steps.map((s, i) => (
            <li key={s.name} style={{ '--n': i }}><strong>{s.name}</strong><p>{s.text}</p><span>{s.tools}</span></li>
          ))}
        </ol>
      </div>
    </div>
  )
}

function AspOl() {
  const tests = impact.asp.find((w) => w.gain)
  return (
    <div className="chapter wrap" id="asp-ol">
      <Company job={asp} />
      <ul className="results">
        <Result value={<>+<Count to={tests.gain} />%</>} title={tests.name} text={tests.text}>
          <div className="grow" aria-hidden="true"><i>Before</i><b style={{ flexGrow: tests.gain / 100 }}>+{tests.gain}%</b></div>
        </Result>
        <li className="made reveal">
          <ul>
            {impact.asp.filter((w) => !w.gain).map((w) => (
              <li key={w.name}>
                <div className="scene" aria-hidden="true">{ART[w.art]}</div>
                <h4>{w.name}</h4>
                <p>{w.text}</p>
                {w.tools && <p className="with">{w.tools}</p>}
              </li>
            ))}
          </ul>
        </li>
      </ul>
    </div>
  )
}

export default function Impact() {
  return (
    <section className="impact" id="results">
      <div className="era">
        <div className="wrap">
          <h2 className="reveal">{years(asp.from)}+ years of building, testing and fixing</h2>
          <Timeline />
        </div>
        <GbTech />
      </div>
      <div className="era blue"><AspOl /></div>
    </section>
  )
}
