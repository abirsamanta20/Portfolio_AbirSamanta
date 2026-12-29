import { useState } from 'react'
import { skills } from '../data.js'

const files = import.meta.glob('../assets/logos/*.svg', { eager: true, query: '?url', import: 'default' })
const logo = (name) => files[`../assets/logos/${name}.svg`]

const total = skills.reduce((n, g) => n + g.items.length, 0)

// One colour panel per group, one logo tile per skill. The buttons light up one group at a time.
export default function Skills() {
  const [picked, setPicked] = useState('')
  return (
    <section className="band navy" id="skills">
      <div className="wrap">
        <div className="head reveal">
          <h2>What I work with</h2>
          <p>{total} tools and skills. Pick a group to light it up.</p>
        </div>
        <div className="groups reveal" role="group" aria-label="Highlight a group">
          <button type="button" aria-pressed={!picked} onClick={() => setPicked('')}>All <span>{total}</span></button>
          {skills.map((g) => (
            <button type="button" key={g.name} data-tone={g.tone} aria-pressed={picked === g.name} onClick={() => setPicked(picked === g.name ? '' : g.name)}>
              {g.name} <span>{g.items.length}</span>
            </button>
          ))}
        </div>
        <div className="kits">
          {skills.map((g, i) => (
            <div className={`kit reveal ${g.tone}`} key={g.name} data-dim={Boolean(picked) && picked !== g.name} style={{ '--delay': `${i * 80}ms` }}>
              <h3>{g.name}</h3>
              <ul>
                {g.items.map(([name, file], n) => (
                  <li key={name} style={{ '--n': n }}>
                    <span className="logo-tile"><img src={logo(file)} width="40" height="40" alt="" /></span>
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
