import { ticker } from '../data.js'

export default function Ticker() {
  const set = (hidden) => (
    <ul aria-hidden={hidden || undefined}>{ticker.map((t) => <li key={t}>{t}</li>)}</ul>
  )
  return <div className="ticker"><div>{set(false)}{set(true)}</div></div>
}
