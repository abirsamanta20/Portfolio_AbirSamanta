import { useEffect } from 'react'

// Page-wide behaviour: scroll reveals, the active menu link and the colour fills on buttons.
export function usePageEffects(setActive) {
  useEffect(() => {
    // Fade sections in once, as they enter the screen.
    const seen = new IntersectionObserver(
      (list) => list.forEach((e) => {
        if (!e.isIntersecting) return
        e.target.classList.add('in')
        seen.unobserve(e.target)
      }),
      { rootMargin: '0px 0px -8% 0px' },
    )
    document.querySelectorAll('.reveal').forEach((el) => seen.observe(el))

    // Highlight the nav link of the section in the middle of the screen.
    const spy = new IntersectionObserver(
      (list) => list.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -54% 0px' },
    )
    document.querySelectorAll('section[id]').forEach((el) => spy.observe(el))

    // Colour fills grow from the point where the pointer enters or leaves.
    const origin = (e) => {
      const el = e.target.closest?.('.fill')
      if (!el || el.contains(e.relatedTarget)) return
      const b = el.getBoundingClientRect()
      el.style.setProperty('--x', `${e.clientX - b.x}px`)
      el.style.setProperty('--y', `${e.clientY - b.y}px`)
    }
    document.addEventListener('pointerover', origin)
    document.addEventListener('pointerout', origin)
    return () => {
      seen.disconnect()
      spy.disconnect()
      document.removeEventListener('pointerover', origin)
      document.removeEventListener('pointerout', origin)
    }
  }, [setActive])
}
