// Months from 'YYYY-MM' up to another month, or up to today.
export function months(from, to) {
  const [y, m] = from.split('-').map(Number)
  const now = new Date()
  const [y2, m2] = to ? to.split('-').map(Number) : [now.getFullYear(), now.getMonth() + 1]
  return (y2 - y) * 12 + (m2 - m)
}

export const years = (from) => Math.floor(months(from) / 12)

export function duration(n) {
  const y = Math.floor(n / 12)
  const m = n % 12
  const part = (v, word) => (v ? `${v} ${word}${v === 1 ? '' : 's'}` : '')
  return [part(y, 'year'), part(m, 'month')].filter(Boolean).join(' ')
}
