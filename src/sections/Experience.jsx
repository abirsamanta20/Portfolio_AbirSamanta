import { jobs } from '../data.js'
import { duration, months } from '../utils/time.js'

const NAVY = '#0e1a33'
const LIT = '#1c2c50'
const BLUE = '#2350e8'
const SKY = '#a9d3ff'
const PEACH = '#ff9e6d'

const Tick = ({ x, y, ...rest }) => (
  <path className="ex-tick" d={`m${x - 5} ${y} 4 4 7-8`} fill="none" stroke={NAVY} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" pathLength="1" {...rest} />
)
const at = (i) => ({ style: { '--i': i } })

// The route in the requirements tile: it passes every step and runs off the right edge.
const ROUTE = 'M16 258C32 250 46 240 72 240c70 0 70 50 139 50s69-50 138-50 69 50 138 50c45 0 60-22 93-22'
const STEPS = [
  {
    name: 'Define', x: 72, y: 240, tilt: -5, color: SKY,
    screen: <><circle cx="16" cy="15" r="4" fill={NAVY} /><circle cx="29" cy="15" r="4" fill={NAVY} /><rect x="12" y="28" width="92" height="48" rx="8" fill={BLUE} /><path d="M16 92h84M16 110h50" stroke={NAVY} strokeWidth="8" strokeLinecap="round" /><path d="m78 60 9 34 9-13 15-3z" fill="#fff" stroke={NAVY} strokeWidth="4" strokeLinejoin="round" /></>,
  },
  {
    name: 'Testing', x: 211, y: 290, tilt: 4, color: '#fff',
    screen: <><path d="M16 20h34M16 62h46" stroke={NAVY} strokeWidth="7" strokeLinecap="round" /><rect x="12" y="29" width="92" height="22" rx="7" fill={SKY} /><rect x="13.500" y="72.500" width="89" height="21" rx="7" fill="#fff" stroke={BLUE} strokeWidth="3.500" /><path d="M23 78v10" stroke={BLUE} strokeWidth="3" strokeLinecap="round" /><rect x="12" y="106" width="58" height="22" rx="8" fill={PEACH} /></>,
  },
  {
    name: 'Defects', x: 349, y: 240, tilt: -4, color: PEACH,
    screen: [0, 1, 2].map((n) => <g key={n}><rect x="13" y={18 + n * 38} width="28" height="28" rx="8" fill="#fff" /><path className="ex-tick" d={`m20 ${32 + n * 38} 6 6 10-12`} fill="none" stroke={BLUE} strokeWidth="4.500" strokeLinecap="round" strokeLinejoin="round" pathLength="1" {...at(n + 2)} /><path d={`M54 ${32 + n * 38}h${n === 1 ? 28 : 46}`} stroke={NAVY} strokeWidth="8" strokeLinecap="round" /></g>),
  },
  {
    name: 'Reporting', x: 487, y: 290, tilt: 5, color: BLUE,
    screen: <>
      {[[18, 24, PEACH], [96, 20, SKY], [100, 112, PEACH], [20, 116, '#fff'], [58, 14, '#fff'], [60, 127, SKY]].map(([x, y, c], n) => <rect className="ex-bit" key={n} x={x - 5} y={y - 5} width="10" height="10" rx={n % 2 ? 5 : 2} fill={c} />)}
      <circle cx="58" cy="70" r="38" fill="#fff" /><path className="ex-tick" d="m40 71 13 13 24-28" fill="none" stroke={BLUE} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" pathLength="1" {...at(5)} />
    </>,
  },
]

// One drawing per duty. They play once on scroll and again on hover (see .duty in styles/experience.css).
const ART = {
  automation: (
    <svg viewBox="0 0 400 250">
      <path d="M0 16A16 16 0 0 1 16 0h384v250H0z" fill={LIT} />
      <circle cx="22" cy="20" r="5" fill={PEACH} /><circle cx="38" cy="20" r="5" fill={SKY} /><circle cx="54" cy="20" r="5" fill="#fff" />
      {['login.cy.js', 'enrollment.cy.js', 'claims.py', 'search.robot'].map((name, i) => (
        <g key={name}>
          <circle cx="32" cy={64 + i * 38} r="11" fill={PEACH} />
          <Tick x={31} y={64 + i * 38} {...at(i)} />
          <text x="56" y={70 + i * 38} fill="#fff" fontSize="17" fontFamily="ui-monospace, Consolas, monospace">{name}</text>
          <rect x="250" y={59 + i * 38} width="126" height="10" rx="5" fill={NAVY} />
          <rect className="ex-run" x="250" y={59 + i * 38} width="126" height="10" rx="5" fill={SKY} {...at(i)} />
        </g>
      ))}
      <rect x="20" y="212" width="356" height="2" fill="#3a4c78" />
      <text x="20" y="237" fill={PEACH} fontSize="16" fontWeight="700" fontFamily="ui-monospace, Consolas, monospace">all passed</text>
    </svg>
  ),
  frontend: (
    <svg viewBox="0 0 320 170">
      {[[BLUE, 'ex-left'], [PEACH, 'ex-right'], [NAVY, '']].map(([color, move]) => (
        <g className={`ex-win ${move}`} key={color}>
          <rect x="80" y="22" width="160" height="170" rx="12" fill={color} />
          <path d="M80 48h160v130H80z" fill="#fff" />
          <circle cx="94" cy="35" r="3.500" fill="#fff" /><circle cx="105" cy="35" r="3.500" fill="#fff" /><circle cx="116" cy="35" r="3.500" fill="#fff" />
          <rect x="94" y="62" width="132" height="46" rx="6" fill={color} />
          <path d="M97 124h90M97 140h122M97 156h70" stroke={NAVY} strokeWidth="6" strokeLinecap="round" />
        </g>
      ))}
    </svg>
  ),
  documents: (
    <svg viewBox="0 0 320 170">
      <rect className="ex-sheet ex-left" x="98" y="20" width="124" height="170" rx="10" fill={SKY} />
      <rect className="ex-sheet ex-right" x="98" y="20" width="124" height="170" rx="10" fill={PEACH} />
      <rect x="98" y="20" width="124" height="170" rx="10" fill="#fff" />
      <rect x="112" y="36" width="60" height="10" rx="5" fill={NAVY} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x="112" y={60 + i * 27} width="18" height="18" rx="5" fill={SKY} />
          <Tick x={120} y={69 + i * 27} {...at(i)} />
          <rect x="140" y={65 + i * 27} width={i % 2 ? 46 : 66} height="8" rx="4" fill={NAVY} />
        </g>
      ))}
    </svg>
  ),
  bugs: (
    <svg viewBox="0 0 320 170">
      {[24, 118, 212].map((x) => (
        <g key={x}><rect x={x} y="20" width="84" height="170" rx="12" fill={NAVY} /><rect x={x + 12} y="33" width="34" height="7" rx="3.500" fill={SKY} /></g>
      ))}
      {[[34, 52], [34, 96], [128, 52]].map(([x, y]) => (
        <g key={`${x}${y}`}>
          <rect x={x} y={y} width="64" height="36" rx="8" fill="#fff" />
          <path d={`M${x + 10} ${y + 12}l14 12m0-12-14 12m-3-6h20`} stroke={NAVY} strokeWidth="2.400" strokeLinecap="round" />
          <ellipse cx={x + 17} cy={y + 18} rx="5.500" ry="7.500" fill="#ff5263" />
          <path d={`M${x + 36} ${y + 18}h18`} stroke={NAVY} strokeWidth="5" strokeLinecap="round" />
        </g>
      ))}
      <g className="ex-card">
        <rect x="222" y="52" width="64" height="36" rx="8" fill={SKY} />
        <circle cx="239" cy="70" r="9.500" fill="#fff" />
        <Tick x={238} y={70} {...at(3)} />
        <path d="M258 70h18" stroke={NAVY} strokeWidth="5" strokeLinecap="round" />
      </g>
    </svg>
  ),
  data: (
    <svg viewBox="0 0 320 170">
      <rect x="40" y="20" width="240" height="170" rx="12" fill="#fff" />
      <path d="M40 32a12 12 0 0 1 12-12h216a12 12 0 0 1 12 12v18H40z" fill={BLUE} />
      <path d="M56 35h40M126 35h46M200 35h30" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M56 ${68 + i * 30}h${i % 2 ? 50 : 36}M126 ${68 + i * 30}h${i % 2 ? 34 : 56}M200 ${68 + i * 30}h28`} stroke={SKY} strokeWidth="7" strokeLinecap="round" />)}
      <g className="ex-scan">
        <rect x="32" y="54" width="256" height="28" rx="9" fill={PEACH} />
        <path d="M56 68h36M126 68h56M200 68h28" stroke={NAVY} strokeWidth="7" strokeLinecap="round" />
        <circle cx="262" cy="68" r="9.500" fill="#fff" /><path d="m257 68 4 4 7-8" fill="none" stroke={NAVY} strokeWidth="2.600" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  ),
  requirements: (
    <svg viewBox="0 0 560 350">
      <path d={ROUTE} fill="none" stroke={LIT} strokeWidth="22" strokeLinecap="round" />
      <path className="ex-flow" d={ROUTE} fill="none" stroke={BLUE} strokeWidth="10" strokeLinecap="round" pathLength="1" />
      <path className="ex-light" d={ROUTE} fill="none" stroke="#fff" strokeWidth="10" strokeLinecap="round" pathLength="1" />
      {STEPS.map(({ name, x, y, tilt, color, screen }, i) => (
        <g key={name}>
          <path d={`M${x} ${y - 60}v50`} stroke={color} strokeWidth="4" strokeDasharray="1 9" strokeLinecap="round" />
          <g transform={`translate(${x - 58} ${y - 206}) rotate(${tilt} 58 70)`}>
            <g className="ex-step" {...at(i)}><rect width="116" height="140" rx="16" fill={color} />{screen}</g>
          </g>
          <circle cx={x} cy={y} r="13" fill={color} stroke={NAVY} strokeWidth="5" />
          <text x={x} y={y + 42} textAnchor="middle" fill="#fff" fontSize="21" fontWeight="700">{name}</text>
        </g>
      ))}
    </svg>
  ),
  edi: (
    <svg viewBox="0 0 320 170">
      <rect x="24" y="24" width="104" height="122" rx="12" fill={NAVY} />
      <g fill={SKY} fontSize="14" fontFamily="ui-monospace, Consolas, monospace"><text x="38" y="52">ISA*00*</text><text x="38" y="75">GS*BE*</text><text x="38" y="98">ST*834*</text><text x="38" y="121">INS*Y*</text></g>
      <rect x="192" y="24" width="104" height="122" rx="12" fill="#fff" />
      <path d="M192 36a12 12 0 0 1 12-12h80a12 12 0 0 1 12 12v14H192z" fill={BLUE} />
      <path d="M192 74h104M192 98h104M192 122h104M227 50v96M261 50v96" stroke={SKY} strokeWidth="2.500" />
      <g fill="none" stroke={NAVY} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <path className="ex-go" d="M142 70h34m-10-10 10 10-10 10" /><path className="ex-back" d="M178 102h-34m10-10-10 10 10 10" />
      </g>
    </svg>
  ),
  reports: (
    <svg viewBox="0 0 320 170">
      <path d="M32 170V24M32 60h256M32 97h256M32 134h256" stroke="#3a4c78" strokeWidth="2" />
      {[52, 70, 62, 92, 84, 116].map((h, i) => <rect className="ex-bar" key={i} x={48 + i * 40} y={170 - h} width="26" height={h + 4} rx="6" fill={i === 5 ? PEACH : SKY} {...at(i)} />)}
      <path className="ex-line" d="M61 96 101 78l40 8 40-30 40 8 40-34" fill="none" stroke="#fff" strokeWidth="4.500" strokeLinecap="round" strokeLinejoin="round" pathLength="1" />
    </svg>
  ),
  design: (
    <svg viewBox="0 0 320 170">
      <rect x="44" y="20" width="232" height="170" rx="12" fill="#fff" />
      <circle className="ex-orb" cx="222" cy="72" r="34" fill={SKY} />
      <path d="M62 170v-34l44-30 40 26 34-18 78 40v16z" fill={BLUE} />
      <g className="ex-pick">
        <rect x="68" y="42" width="92" height="44" fill={PEACH} />
        <text x="114" y="75" textAnchor="middle" fill={NAVY} fontSize="32" fontWeight="650" fontFamily="'Fraunces Variable', Georgia, serif">Aa</text>
        <path d="M68 42h92v44H68z" fill="none" stroke={NAVY} strokeWidth="2.500" />
        {[[68, 42], [160, 42], [68, 86], [160, 86]].map(([x, y]) => <rect key={`${x}${y}`} x={x - 5} y={y - 5} width="10" height="10" rx="2" fill="#fff" stroke={NAVY} strokeWidth="2.500" />)}
        <path d="m164 90 7 26 6-10 12-2z" fill={NAVY} stroke="#fff" strokeWidth="2.500" strokeLinejoin="round" />
      </g>
    </svg>
  ),
}

// "End-to-end" gets the big italic treatment when a title starts with it.
function Title({ children }) {
  const lead = 'End-to-end '
  return children.startsWith(lead) ? <><em>{lead}</em>{children.slice(lead.length)}</> : children
}

function JobHead({ job }) {
  return (
    <header className="job-head reveal">
      <div>
        <h3>{job.company}</h3>
        <p className="job-role">{job.role}</p>
        {job.about && <p className="job-about">{job.about}</p>}
      </div>
      <div className="job-facts">
        {!job.to && <span className="now-badge">Working here now</span>}
        <p><strong>{duration(months(job.from, job.to))}</strong></p>
        <p>{job.dates}</p>
        <p>{job.place}</p>
      </div>
    </header>
  )
}

export default function Experience() {
  const [current, ...earlier] = jobs
  return (
    <section className="band white" id="work">
      <div className="wrap">
        <h2 className="reveal">Experience</h2>
        <article className="job">
          <JobHead job={current} />
          <ul className="duties">
            {current.groups.map(([title, text, art], i) => (
              <li className={`reveal ${art ? `d-${art}` : ''}`} key={title} style={{ '--delay': `${(i % 3) * 90}ms` }}>
                <div className="duty">
                  <div className="duty-text"><h4><Title>{title}</Title></h4><p>{text}</p></div>
                  {ART[art] && <div className="duty-art" aria-hidden="true">{ART[art]}</div>}
                </div>
              </li>
            ))}
          </ul>
        </article>
        {earlier.map((job) => (
          <article className="job earlier" key={job.company}>
            <JobHead job={job} />
            <ul className="earlier-list">
              {job.groups.map(([title, text]) => (
                <li className="reveal" key={title}><h4>{title}</h4><p>{text}</p></li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
