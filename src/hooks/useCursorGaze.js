import { useEffect, useRef } from 'react'

// Raw pointer position in CSS pixels (null until the first move), plus
// --mx / --my (-1..1) on <html> so CSS can do cursor parallax (floating badges).
export function useCursorGaze() {
  const pointer = useRef({ x: null, y: null })

  useEffect(() => {
    const root = document.documentElement
    const onMove = (e) => {
      pointer.current.x = e.clientX
      pointer.current.y = e.clientY
      root.style.setProperty('--mx', ((e.clientX / window.innerWidth) * 2 - 1).toFixed(3))
      root.style.setProperty('--my', ((e.clientY / window.innerHeight) * 2 - 1).toFixed(3))
    }
    const onLeave = () => { pointer.current.x = null; pointer.current.y = null }
    window.addEventListener('pointermove', onMove)
    document.addEventListener('pointerleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return pointer
}
