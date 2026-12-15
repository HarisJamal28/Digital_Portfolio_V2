import { useEffect, useRef, useState } from 'react'

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// true once the element has entered the viewport (stays true afterwards).
export function useInView(threshold = 0.25) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) { setInView(true); return }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setInView(true); io.disconnect() }
    }, { threshold, rootMargin: '0px 0px -8% 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])
  return [ref, inView]
}

// Counts from the previous value to `target` once `start` is true.
export function useCountUp(target, start = true, duration = 1500) {
  const [value, setValue] = useState(0)
  const from = useRef(0)
  useEffect(() => {
    if (!start || target == null) return
    if (prefersReducedMotion()) { setValue(target); return }
    const begin = performance.now()
    const startVal = from.current
    let raf
    const tick = (now) => {
      const t = Math.min(1, (now - begin) / duration)
      const eased = 1 - Math.pow(1 - t, 4) // ease-out quart
      const v = startVal + (target - startVal) * eased
      from.current = v
      setValue(v)
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target, start, duration])
  return Math.round(value)
}

// Live numbers from the public GitHub API. Falls back to `fallback` if offline / rate-limited.
export function useGithubStats(user, fallback) {
  const [stats, setStats] = useState(fallback)
  useEffect(() => {
    let dead = false
    ;(async () => {
      try {
        const [u, r] = await Promise.all([
          fetch(`https://api.github.com/users/${user}`).then((x) => x.ok ? x.json() : Promise.reject()),
          fetch(`https://api.github.com/users/${user}/repos?per_page=100`).then((x) => x.ok ? x.json() : Promise.reject()),
        ])
        if (dead) return
        const own = r.filter((repo) => !repo.fork)
        setStats({
          repos: u.public_repos,
          languages: new Set(r.map((repo) => repo.language).filter(Boolean)).size || fallback.languages,
          commitsYear: fallback.commitsYear,
          live: true,
        })
      } catch { /* keep fallback */ }
    })()
    return () => { dead = true }
  }, [user]) // eslint-disable-line react-hooks/exhaustive-deps
  return stats
}
