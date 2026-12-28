import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'

const KINDS = {
  minor: { color: '#a9d3ff', size: 50, speed: 55, points: 10, hp: 1 },
  major: { color: '#ff9e6d', size: 58, speed: 85, points: 20, hp: 1 },
  critical: { color: '#ff5263', size: 70, speed: 70, points: 50, hp: 2 },
}
const COMBO_MS = 1600
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches

let nextId = 1
function spawn(level) {
  const total = Math.min(4 + level, 12)
  const critical = Math.min(level, 4)
  const major = Math.min(level, 4)
  return Array.from({ length: total }, (_, i) => {
    const kind = i < critical ? 'critical' : i < critical + major ? 'major' : 'minor'
    return { id: nextId++, kind, hp: KINDS[kind].hp }
  })
}

const best = {
  read: (level) => { try { return Number(localStorage.getItem(`bughunt-${level}`)) || 0 } catch { return 0 } },
  save: (level, t) => { try { localStorage.setItem(`bughunt-${level}`, t) } catch { /* storage is off */ } },
}

function BugIcon({ hurt }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <g className="edge" fill="none" stroke="#070707" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
        <path d="m16 19-7-3-3-6M15 27H6l-3 3M17 34l-6 4-1 6M32 19l7-3 3-6M33 27h9l3 3M31 34l6 4 1 6M21 9c-1-4-4-5-6-6M27 9c1-4 4-5 6-6" />
        <path d="M17 14a7 7 0 0 1 14 0c3 3 4 9 4 15s-4 14-11 14-11-8-11-14 1-12 4-15z" />
      </g>
      <g fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path className="legs-a" d="m16 19-7-3-3-6M15 27H6l-3 3M17 34l-6 4-1 6" />
        <path className="legs-b" d="m32 19 7-3 3-6M33 27h9l3 3M31 34l6 4 1 6" />
        <path d="M21 9c-1-4-4-5-6-6M27 9c1-4 4-5 6-6" />
      </g>
      <path d="M17 14a7 7 0 0 1 14 0z" fill="currentColor" />
      <path d="M23.2 16C15 16 13 23 13 29s4 14 10.200 14z" fill="currentColor" />
      <path d="M24.800 16C33 16 35 23 35 29s-4 14-10.200 14z" fill="currentColor" />
      <path d="M16 23c1-3 3-5 6-5.500" stroke="#fff" strokeOpacity=".7" strokeWidth="2" strokeLinecap="round" fill="none" />
      <g fill="#070707">
        <circle cx="21" cy="11.500" r="1.300" /><circle cx="27" cy="11.500" r="1.300" />
        <circle cx="18.500" cy="28" r="2.200" /><circle cx="29.500" cy="28" r="2.200" />
        <circle cx="20" cy="36" r="1.600" /><circle cx="28" cy="36" r="1.600" />
      </g>
      {hurt && <path d="m16 21 5 5-3 4 6 3-2 6" fill="none" stroke="#fff" strokeWidth="2.400" strokeLinejoin="round" />}
    </svg>
  )
}

// Short-lived effect elements. Each removes itself when its animation ends.
function effect(host, className, x, y, frames, options, text) {
  const el = document.createElement('span')
  el.className = className
  el.style.left = `${x}px`
  el.style.top = `${y}px`
  if (text) el.textContent = text
  if (options.color) el.style.setProperty('--c', options.color)
  host.append(el)
  el.animate(frames, { fill: 'forwards', easing: 'cubic-bezier(.2,.8,.2,1)', ...options }).onfinish = () => el.remove()
}

function sparks(host, x, y, colors, count, reach) {
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2 + Math.random() * 0.5
    const d = reach * (0.45 + Math.random() * 0.55)
    const end = `translate(${Math.cos(a) * d}px, ${Math.sin(a) * d}px) rotate(${a}rad)`
    effect(host, 'spark', x, y,
      [{ transform: `rotate(${a}rad)`, opacity: 1 }, { transform: end, opacity: 1, offset: 0.6 }, { transform: `${end} scale(0)`, opacity: 0 }],
      { duration: 600 + Math.random() * 400, color: colors[i % colors.length] })
  }
}

export default function BugHunt() {
  const [level, setLevel] = useState(1)
  const [bugs, setBugs] = useState(() => spawn(1))
  const [phase, setPhase] = useState('ready')
  const [score, setScore] = useState(0)
  const [result, setResult] = useState(null)
  const layer = useRef(null)
  const fx = useRef(null)
  const clock = useRef(null)
  const move = useRef(new Map())
  const game = useRef({ time: 0, running: false, combo: 0, last: 0, mouse: null, down: '' })

  // A random spot that is not on the text, the buttons or the face.
  const spot = useCallback(() => {
    const box = layer.current.getBoundingClientRect()
    const hero = layer.current.closest('.hero')
    const blocked = [...hero.querySelectorAll('.intro, .row, .hud')].map((el) => el.getBoundingClientRect())
    const p = hero.querySelector('.portrait').getBoundingClientRect()
    blocked.push({ left: p.left + p.width * 0.34, right: p.left + p.width * 0.67, top: p.top, bottom: p.top + p.height * 0.52 })
    let point
    for (let i = 0; i < 30; i++) {
      point = { x: 40 + Math.random() * (box.width - 80), y: 40 + Math.random() * (box.height - 80) }
      const x = point.x + box.left
      const y = point.y + box.top
      if (!blocked.some((b) => x > b.left - 34 && x < b.right + 34 && y > b.top - 34 && y < b.bottom + 34)) break
    }
    return point
  }, [])

  const place = (m) => {
    m.el.style.transform = `translate(${m.x}px, ${m.y}px) rotate(${m.a + Math.PI / 2}rad)`
  }

  useLayoutEffect(() => {
    layer.current.querySelectorAll('.bug').forEach((el) => {
      const id = Number(el.dataset.id)
      if (move.current.has(id)) return
      const kind = KINDS[el.dataset.kind]
      const m = { ...spot(), to: spot(), a: Math.random() * 6.28, el, hp: kind.hp, speed: kind.speed, panic: 0 }
      move.current.set(id, m)
      place(m)
    })
  }, [bugs, spot])

  useEffect(() => {
    const g = game.current
    const host = layer.current
    const hero = host.closest('.hero')
    const still = calm()
    let frame = 0
    let before = 0
    const tick = (now) => {
      const dt = Math.min((now - before) / 1000, 0.05)
      if (g.running) {
        g.time += (now - before) / 1000
        clock.current.textContent = `${g.time.toFixed(1)}s`
      }
      before = now
      if (!still) {
        const pace = 1 + (level - 1) * 0.14
        move.current.forEach((m) => {
          const dx = m.to.x - m.x
          const dy = m.to.y - m.y
          if (Math.hypot(dx, dy) < 26) m.to = spot()
          let speed = m.speed * pace
          if (m.panic > 0) { m.panic -= dt; speed *= 2.2 }
          // Scurry a little faster when the pointer closes in.
          else if (g.mouse && Math.hypot(g.mouse.x - m.x, g.mouse.y - m.y) < 120) speed *= 1.35
          const want = Math.atan2(dy, dx) + Math.sin(now / 260 + m.speed) * 0.35
          const turn = Math.atan2(Math.sin(want - m.a), Math.cos(want - m.a))
          m.a += turn * Math.min(1, dt * 5)
          m.x = Math.max(28, Math.min(host.clientWidth - 28, m.x + Math.cos(m.a) * speed * dt))
          m.y = Math.max(28, Math.min(host.clientHeight - 28, m.y + Math.sin(m.a) * speed * dt))
          place(m)
        })
      }
      frame = requestAnimationFrame(tick)
    }
    // Run only while the hero is on screen, so the clock and CPU rest otherwise.
    const watch = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame)
      if (e.isIntersecting) { before = performance.now(); frame = requestAnimationFrame(tick) }
    })
    watch.observe(host)
    const wake = () => { before = performance.now() }
    const track = (e) => {
      const b = host.getBoundingClientRect()
      g.mouse = e.pointerType === 'mouse' ? { x: e.clientX - b.left, y: e.clientY - b.top } : null
    }
    const lost = () => { g.mouse = null }
    hero.addEventListener('pointermove', track)
    hero.addEventListener('pointerleave', lost)
    document.addEventListener('visibilitychange', wake)
    return () => {
      watch.disconnect()
      cancelAnimationFrame(frame)
      hero.removeEventListener('pointermove', track)
      hero.removeEventListener('pointerleave', lost)
      document.removeEventListener('visibilitychange', wake)
    }
  }, [level, spot])

  const hit = (bug) => {
    const m = move.current.get(bug.id)
    if (!m) return
    const g = game.current
    const kind = KINDS[bug.kind]
    const quiet = calm()
    if (!g.running) { g.running = true; setPhase('playing') }

    if (--m.hp > 0) {
      m.panic = 0.9
      m.to = spot()
      setBugs((list) => list.map((b) => (b.id === bug.id ? { ...b, hp: m.hp } : b)))
      if (!quiet) sparks(fx.current, m.x, m.y, ['#fff', kind.color], 8, 46)
      effect(fx.current, 'pop', m.x, m.y, [{ transform: 'translate(-50%,-60%)' }, { transform: 'translate(-50%,-190%)', opacity: 0 }], { duration: 900, color: '#fff' }, 'Once more!')
      return
    }

    const now = performance.now()
    g.combo = now - g.last < COMBO_MS ? Math.min(g.combo + 1, 5) : 1
    g.last = now
    const points = kind.points * g.combo
    setScore((s) => s + points)
    move.current.delete(bug.id)
    setBugs((list) => list.filter((b) => b.id !== bug.id))

    if (!quiet) {
      effect(fx.current, 'ring', m.x, m.y, [{ transform: 'translate(-50%,-50%) scale(.2)', opacity: 1 }, { transform: 'translate(-50%,-50%) scale(1)', opacity: 0 }], { duration: 650, color: kind.color })
      sparks(fx.current, m.x, m.y, [kind.color, '#fff', kind.color], 16, 92)
    }
    effect(fx.current, 'stamp', m.x, m.y, [{ transform: 'translate(-50%,-50%) scale(1.8)', opacity: 0 }, { transform: 'translate(-50%,-50%) scale(1)', opacity: 1, offset: 0.15 }, { transform: 'translate(-50%,-50%) scale(1)', opacity: 1, offset: 0.7 }, { transform: 'translate(-50%,-50%) scale(.9)', opacity: 0 }], { duration: 1500, color: kind.color }, 'Fixed')
    effect(fx.current, 'pop', m.x, m.y, [{ transform: 'translate(-50%,-110%)' }, { transform: 'translate(-50%,-270%)', opacity: 0 }], { duration: 1200, color: kind.color }, g.combo > 1 ? `+${points}  combo x${g.combo}` : `+${points}`)

    if (move.current.size === 0) {
      g.running = false
      const time = Number(g.time.toFixed(1))
      const old = best.read(level)
      const record = !old || time < old
      if (record) best.save(level, time)
      setResult({ time, record: record && old > 0 })
      setPhase('won')
      if (!quiet) {
        const w = layer.current.clientWidth
        const h = layer.current.clientHeight
        ;[0.3, 0.55, 0.8].forEach((x, i) => setTimeout(() => fx.current && sparks(fx.current, w * x, h * (0.3 + (i % 2) * 0.2), ['#a9d3ff', '#ff9e6d', '#ff5263', '#fff'], 30, 210), i * 170))
      }
    }
  }

  const start = (next) => {
    const g = game.current
    g.time = 0
    g.running = false
    g.combo = 0
    clock.current.textContent = '0.0s'
    move.current.clear()
    if (next === level) setScore(0)
    setLevel(next)
    setBugs(spawn(next))
    setResult(null)
    setPhase('ready')
  }

  const total = Math.min(4 + level, 12)
  const record = best.read(level)

  return (
    <>
      <div className={`hud ${phase}`}>
        <dl>
          <div><dt>Level</dt><dd>{level}</dd></div>
          <div><dt>Score</dt><dd key={score} className="bump">{score}</dd></div>
          <div><dt>Time</dt><dd ref={clock}>0.0s</dd></div>
          <div><dt>Best</dt><dd>{record ? `${record.toFixed(1)}s` : 'None'}</dd></div>
        </dl>
        <div className="meter" aria-hidden="true">
          {Array.from({ length: total }, (_, i) => <i key={i} className={i < total - bugs.length ? 'on' : ''} />)}
        </div>
        <div className="say">
          <p role="status">
            {phase === 'won'
              ? `Level ${level} passed in ${result.time.toFixed(1)}s.${result.record ? ' New best!' : ''}`
              : phase === 'playing'
                ? `${bugs.length} ${bugs.length === 1 ? 'bug' : 'bugs'} left.`
                : `${total} bugs got in. Squash them all.`}
          </p>
          {phase === 'won'
            ? <span className="again"><button onClick={() => start(level + 1)}>Next level</button><button className="quiet" onClick={() => start(level)}>Replay</button></span>
            : (
              <ul className="key">
                {Object.entries(KINDS).map(([name, k]) => <li key={name} style={{ '--c': k.color }}>{name[0].toUpperCase() + name.slice(1)}{k.hp > 1 ? ', 2 hits' : ''}</li>)}
              </ul>
            )}
        </div>
      </div>
      <div className="swarm" ref={layer}>
        {bugs.map((b) => (
          <button
            key={b.id}
            type="button"
            className={`bug ${b.kind}`}
            data-id={b.id}
            data-kind={b.kind}
            style={{ '--size': `${KINDS[b.kind].size}px`, color: KINDS[b.kind].color }}
            aria-label={`Squash ${b.kind} bug`}
            onPointerDown={(e) => {
              game.current.down = e.pointerType
              if (e.pointerType === 'mouse' && e.button === 0) hit(b)
            }}
            onClick={(e) => {
              // Mouse hits land on press; touch and keyboard land on click.
              if (e.detail === 0 || game.current.down !== 'mouse') hit(b)
            }}
          >
            <BugIcon hurt={b.hp < KINDS[b.kind].hp} />
          </button>
        ))}
        <div className="fx" ref={fx} aria-hidden="true" />
      </div>
    </>
  )
}
