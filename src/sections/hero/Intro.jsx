import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { intro } from '../../data.js'
import { years } from '../../utils/time.js'

// Letters rise in one after another on load.
function Name() {
  const total = intro.name.replace(' ', '').length - 1
  let n = 0
  return (
    <h1 aria-label={intro.name}>
      {intro.name.split(' ').map((word) => (
        <span className="word" key={word} aria-hidden="true">
          {[...word].map((c, i) => (
            <span className="cell" key={i} style={{ '--i': n, '--mix': `${Math.round((n++ / total) * 100)}%` }}><i>{c}</i></span>
          ))}
        </span>
      ))}
    </h1>
  )
}

// A label that rolls from one speciality to the next and resizes to fit.
function Focus() {
  const [at, setAt] = useState(0)
  const [held, setHeld] = useState(false)
  const box = useRef(null)

  useLayoutEffect(() => {
    const fit = () => {
      const word = box.current?.children[at]
      if (word) box.current.style.width = `${word.offsetWidth}px`
    }
    fit()
    document.fonts?.ready.then(fit)
    addEventListener('resize', fit)
    return () => removeEventListener('resize', fit)
  }, [at])

  useEffect(() => {
    if (held || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setInterval(() => setAt((i) => (i + 1) % intro.focus.length), 2400)
    return () => clearInterval(timer)
  }, [held])

  const last = (at + intro.focus.length - 1) % intro.focus.length
  return (
    <p className="focus">
      <span className="sr">Focused on {intro.focus.join(', ')}</span>
      <span aria-hidden="true">Focused on</span>
      <span className={`roll tone-${at % 4}`} ref={box} aria-hidden="true" onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)}>
        {intro.focus.map((f, i) => <b key={f} className={i === at ? 'now' : i === last ? 'gone' : ''}>{f}</b>)}
      </span>
    </p>
  )
}

export default function Intro() {
  return (
    <div className="intro">
      <Name />
      <p className="position"><span>{intro.position}</span></p>
      <Focus />
      <p className="lead">
        For <strong>{years(intro.since)}+ years</strong> at {intro.company}, {intro.business}, I have handled 3 websites and a portal from requirements
        to reporting, testing by hand and with <a href="#skills">{intro.tools}</a>. I am <a href="#education">{intro.certified}</a>, and I also do{' '}
        <a href="#projects">front-end design</a>.
      </p>
    </div>
  )
}
