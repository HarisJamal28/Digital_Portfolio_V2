import { useEffect, useRef } from 'react'

// Soft drifting micro-particles on a fixed canvas behind all sections. Pauses when the tab is hidden,
// and is skipped entirely for reduced-motion users.
export default function Particles() {
  const ref = useRef(null)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const c = ref.current, ctx = c.getContext('2d')
    let w = 0, h = 0, raf = 0, ps = []
    const mouse = { x: -999, y: -999 }
    const init = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth; h = window.innerHeight
      c.width = w * dpr; c.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.round(Math.min(90, (w * h) / 18000))
      ps = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h, r: 0.8 + Math.random() * 2,
        vx: (Math.random() - 0.5) * 0.18, vy: -0.08 - Math.random() * 0.22,
        a: 0.18 + Math.random() * 0.4, t: Math.random() * 6.28, amber: Math.random() < 0.28,
      }))
    }
    const frame = () => {
      ctx.clearRect(0, 0, w, h)
      for (const p of ps) {
        p.t += 0.01
        p.x += p.vx + Math.sin(p.t) * 0.12
        p.y += p.vy
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy
        if (d2 < 14000) { const f = (1 - d2 / 14000) * 0.9; p.x += dx * 0.02 * f; p.y += dy * 0.02 * f }
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w }
        if (p.x < -10) p.x = w + 10; else if (p.x > w + 10) p.x = -10
        ctx.globalAlpha = p.a * (0.7 + 0.3 * Math.sin(p.t * 2))
        ctx.fillStyle = p.amber ? '#d98f1f' : '#1d3c78'
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.2832); ctx.fill()
      }
      raf = requestAnimationFrame(frame)
    }
    const onMove = (e) => { mouse.x = e.clientX; mouse.y = e.clientY }
    const onVis = () => { cancelAnimationFrame(raf); if (!document.hidden) raf = requestAnimationFrame(frame) }
    init(); frame()
    window.addEventListener('resize', init)
    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('visibilitychange', onVis)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', init); window.removeEventListener('pointermove', onMove); document.removeEventListener('visibilitychange', onVis) }
  }, [])
  return <canvas className="particles" ref={ref} aria-hidden="true" />
}
