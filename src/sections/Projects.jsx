import { profile, portal, projects, sites } from '../data.js'

const art = {
  expense: (
    <svg viewBox="0 0 400 260" aria-hidden="true">
      <rect width="400" height="260" fill="#2350e8" />
      <circle cx="330" cy="50" r="120" fill="#4a74ff" />
      <g className="bars">
        {[70, 120, 90, 160, 110, 185].map((h, i) => (
          <rect key={i} style={{ '--i': i }} x={40 + i * 55} y={260 - h} width="38" height={h} rx="6" fill={i === 5 ? '#fff' : '#0e1a33'} />
        ))}
      </g>
      <path className="draw" pathLength="1" d="M40 165C90 100 120 150 165 128S250 95 285 100 335 50 365 40" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
    </svg>
  ),
  campus: (
    <svg viewBox="0 0 400 260" aria-hidden="true">
      <rect width="400" height="260" fill="#a9d3ff" />
      <circle className="sunrise" cx="308" cy="80" r="38" fill="#fff" />
      <path d="M0 200Q100 165 210 195T400 180V260H0Z" fill="#7db6f2" />
      <path d="M90 118h220v112H90z" fill="#0e1a33" />
      <path d="M230 118h80v112h-80z" fill="#091226" />
      <path d="m130 118 70-54 70 54z" fill="#ff9e6d" />
      <path d="m200 64 70 54h-70z" fill="#e07a48" />
      <path d="M200 64V28" stroke="#0e1a33" strokeWidth="4" />
      <path className="flag" d="M202 28h36l-9 9 9 9h-36z" fill="#ff9e6d" />
      <g className="windows">
        {[108, 142, 236, 270].flatMap((x, i) => [136, 176].map((y, j) => (
          <rect key={`${x}${y}`} style={{ '--i': i + j }} x={x} y={y} width="20" height="26" rx="3" fill="#a9d3ff" />
        )))}
      </g>
      <path d="M182 230v-52a18 18 0 0 1 36 0v52z" fill="#fff" />
      <path d="M0 230h400v30H0z" fill="#0e1a33" />
    </svg>
  ),
  schedule: (
    <svg viewBox="0 0 400 260" aria-hidden="true">
      <rect width="400" height="260" fill="#0e1a33" />
      {[0, 1, 2, 3, 4].map((c) => [0, 1, 2, 3].map((r) => (
        <rect key={`${c}${r}`} x={34 + c * 68} y={28 + r * 52} width="60" height="44" rx="7" fill="#1c2c50" />
      )))}
      <rect x="34" y="28" width="60" height="44" rx="7" fill="#a9d3ff" />
      <rect x="102" y="80" width="60" height="96" rx="7" fill="#fff" />
      <rect x="238" y="28" width="60" height="96" rx="7" fill="#a9d3ff" />
      <rect x="306" y="132" width="60" height="44" rx="7" fill="#fff" />
      <rect x="34" y="184" width="60" height="44" rx="7" fill="#fff" />
      <rect className="clash" x="222" y="100" width="60" height="44" rx="7" fill="#ff9e6d" />
    </svg>
  ),
}

function tilt(e) {
  if (e.pointerType !== 'mouse') return
  const el = e.currentTarget
  const b = el.getBoundingClientRect()
  el.style.setProperty('--ry', `${((e.clientX - b.x) / b.width - 0.5) * 9}deg`)
  el.style.setProperty('--rx', `${(0.5 - (e.clientY - b.y) / b.height) * 9}deg`)
}
function rest(e) {
  e.currentTarget.style.setProperty('--ry', '0deg')
  e.currentTarget.style.setProperty('--rx', '0deg')
}

function Site({ site, action = 'Visit site' }) {
  const host = new URL(site.url).hostname.replace('www.', '')
  return (
    <a className="site" href={site.url} target="_blank" rel="noreferrer">
      <div className="browser">
        <div className="bar" aria-hidden="true"><i /><i /><i /><span>{host}</span></div>
        <div className="shot">
          {site.image
            ? <img src={site.image} width="960" height="600" loading="lazy" alt={site.alt || `${site.title} home page`} />
            : <div className="cover" aria-hidden="true">{site.title}</div>}
        </div>
      </div>
      <h3>{site.title}</h3>
      <p>{site.text}</p>
      <span className="visit">{action} <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18 18 6M8 6h10v10" /></svg></span>
    </a>
  )
}

export default function Projects() {
  return (
    <section className="band white" id="projects">
      <div className="wrap">
        <div className="head reveal">
          <h2>Office websites and portal</h2>
          <p>Three live websites and one portal for group insurance in the USA, from my job at GB Tech Service.</p>
        </div>
        <div className="sites">
          {sites.map((s, i) => (
            <div className="reveal" key={s.url} style={{ '--delay': `${i * 90}ms` }}><Site site={s} /></div>
          ))}
        </div>
        <article className="portal">
          <div className="portal-text reveal">
            <h3>{portal.title}</h3>
            <p>{portal.text}</p>
            <ul>{portal.duties.map((d) => <li key={d}>{d}</li>)}</ul>
          </div>
          {portal.sides.map((side, i) => (
            <div className="reveal" key={side.url} style={{ '--delay': `${(i + 1) * 90}ms` }}><Site site={side} action="Open login page" /></div>
          ))}
        </article>
        <div className="head reveal">
          <h2>Personal projects</h2>
          <p>Three applications, from database to interface.</p>
        </div>
        <div className="cards">
          {projects.map((p, i) => (
            <div className="reveal" key={p.title} style={{ '--delay': `${i * 90}ms` }}>
              <article className="card" onPointerMove={tilt} onPointerLeave={rest}>
                <div className="art">{art[p.art]}</div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <ul className="tags" aria-label="Tech stack">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
              </article>
            </div>
          ))}
        </div>
        <a className="btn fill dark" href={profile.github} target="_blank" rel="noreferrer">See the code on GitHub</a>
      </div>
    </section>
  )
}
