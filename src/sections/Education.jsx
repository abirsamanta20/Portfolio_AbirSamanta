import { certifications, education } from '../data.js'
import { useCopy } from '../hooks/useCopy.js'

const NAVY = '#0e1a33'
const BLUE = '#2350e8'
const SKY = '#a9d3ff'
const PEACH = '#ff9e6d'

// A scalloped edge for the seal: 18 shallow bumps around a circle.
const EDGE = (() => {
  const n = 18
  const at = (i, r) => {
    const a = (i / n) * Math.PI * 2
    return `${(150 + Math.cos(a) * r).toFixed(1)} ${(140 + Math.sin(a) * r).toFixed(1)}`
  }
  return `M${at(0, 118)}${Array.from({ length: n }, (_, i) => `Q${at(i + 0.5, 140)} ${at(i + 1, 118)}`).join('')}Z`
})()

const Seal = () => (
  <svg className="seal" viewBox="0 0 300 330" aria-hidden="true">
    <g className="ribbons">
      <path d="m96 226-34 92 36-10 22 24 30-96z" fill={BLUE} />
      <path d="m204 226 34 92-36-10-22 24-30-96z" fill={SKY} />
    </g>
    <path d={EDGE} fill={PEACH} />
    <circle cx="150" cy="140" r="104" fill="#fff" />
    <g className="ring-text">
      <path id="seal-ring" d="M150 56a84 84 0 1 1-.1 0" fill="none" />
      <text fill={NAVY} fontSize="17" fontWeight="700"><textPath href="#seal-ring" textLength="516">CERTIFIED TESTER • FOUNDATION LEVEL • </textPath></text>
    </g>
    <circle cx="150" cy="140" r="70" fill={NAVY} />
    <text x="150" y="141" textAnchor="middle" fill="#fff" fontSize="42" fontWeight="650" letterSpacing="-1" fontFamily="'Fraunces Variable', Georgia, serif">CTFL</text>
    <path className="ex-tick" d="m134 169 11 11 21-24" fill="none" stroke={PEACH} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" pathLength="1" style={{ '--i': 2 }} />
  </svg>
)

const ICONS = {
  database: <><ellipse cx="36" cy="20" rx="18" ry="7" fill="#fff" /><path d="M18 20v32c0 4 8 7 18 7s18-3 18-7V20M18 36c0 4 8 7 18 7s18-3 18-7" fill="none" stroke="#fff" strokeWidth="4.500" /></>,
  cloud: <path d="M24 52a11 11 0 0 1-1-22 15 15 0 0 1 28-3 12.500 12.500 0 0 1-1 25z" fill={NAVY} />,
  data: <><path d="M16 14v44h42" fill="none" stroke={PEACH} strokeWidth="4.500" strokeLinecap="round" strokeLinejoin="round" /><path d="m25 46 10-13 9 7 12-18" fill="none" stroke="#fff" strokeWidth="4.500" strokeLinecap="round" strokeLinejoin="round" /></>,
}

function CredentialId({ id }) {
  const [copied, copy] = useCopy()
  return (
    <div className="credential">
      <div><span>Credential ID</span><strong>{id}</strong></div>
      <button type="button" onClick={() => copy(id)} aria-label="Copy credential ID">
        <span aria-live="polite">{{ done: 'Copied', failed: 'Blocked' }[copied] || 'Copy'}</span>
      </button>
    </div>
  )
}

export default function Education() {
  const lead = certifications.find((c) => c.lead)
  const others = certifications.filter((c) => c !== lead)
  return (
    <section className="band sky" id="education">
      <div className="wrap">
        <div className="head reveal">
          <h2>Education</h2>
          <p>A higher grade at every step, from {education.at(-1).grade} to {education[0].grade}.</p>
        </div>
        {/* Newest first in the page; CSS lines them up oldest to newest on wide screens. */}
        <ol className="climb">
          {education.map((e, i) => (
            <li className="reveal" key={e.title} style={{ '--grade': parseFloat(e.grade), order: -i, '--delay': `${(education.length - 1 - i) * 130}ms` }}>
              <div className="stair">
                <strong>{e.grade}</strong>
                <h3>{e.title}</h3>
                <p>{e.place}</p>
                <span>{e.dates}</span>
              </div>
            </li>
          ))}
        </ol>

        <h2 className="reveal second">Certifications</h2>
        {lead && (
          <article className="diploma reveal">
            <div>
              <h3><em>{lead.short.replace('®', '')}{lead.short.includes('®') && <sup>®</sup>}</em>{lead.title}</h3>
              <p>Issued by {lead.by}, {lead.date}</p>
              {lead.id && <CredentialId id={lead.id} />}
            </div>
            <Seal />
          </article>
        )}
        <ul className="certs">
          {others.map((c, i) => (
            <li className="reveal" key={c.title} style={{ '--delay': `${i * 90}ms` }}>
              <div className="cert">
                {ICONS[c.icon] && <svg className={`cert-icon ${c.icon}`} viewBox="0 0 72 72" aria-hidden="true">{ICONS[c.icon]}</svg>}
                <h3>{c.title}</h3>
                <p>{c.by}</p>
                <span>{c.date}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
