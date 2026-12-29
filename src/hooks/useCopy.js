import { useEffect, useRef, useState } from 'react'

// Copies text and reports back for a moment: '' | 'done' | 'failed'.
export function useCopy() {
  const [state, setState] = useState('')
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])
  const copy = async (text) => {
    let result = 'done'
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      result = 'failed'
    }
    setState(result)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setState(''), 2400)
  }
  return [state, copy]
}
