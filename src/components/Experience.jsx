import { useEffect, useRef, useState } from 'react'
import { EXPERIENCE } from '../data.js'
import { useCountUp } from '../hooks/useMotion.js'
import TechBadge from './TechBadge.jsx'

const N = EXPERIENCE.length
const clamp = (v, a, b) => Math.min(b, Math.max(a, v))

function Stat({ value, suffix, label }) {
  const n = useCountUp(value, true, 1200)
  return (
    <div className="job-stat">
      <b>{n}{suffix}</b>
      <span>{label}</span>
    </div>
  )
}

/**
 * Scroll-driven stepper. The section is N screens tall; a sticky panel stays on screen
 * while scroll progress picks which job is shown and fills the rail.
 */
export default function Experience() {
  const ref = useRef(null)
  const [p, setP] = useState(0)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const el = ref.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const total = r.height - window.innerHeight
      setP(clamp(-r.top / total, 0, 1))
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf) }
  }, [])

  const idx = Math.min(N - 1, Math.floor(p * N))
  const job = EXPERIENCE[idx]

  const jump = (i) => {
    const el = ref.current
    const total = el.offsetHeight - window.innerHeight
    window.scrollTo({ top: el.offsetTop + ((i + 0.5) / N) * total, behavior: 'smooth' })
  }

  return (
    <section id="experience" className="section exp" data-side="left" ref={ref} style={{ height: `${N * 90 + 20}vh` }}>
      <div className="exp-sticky">
        <div className="content">
          <h2>Experience</h2>
          <div className="exp-grid">
            <ol className="rail" aria-label="Jobs">
              <span className="rail-line" aria-hidden="true" />
              <span className="rail-fill" aria-hidden="true" style={{ transform: `scaleY(${p})` }} />
              {EXPERIENCE.map((j, i) => (
                <li key={j.id} className={i === idx ? 'now' : i < idx ? 'past' : ''}>
                  <button onClick={() => jump(i)} aria-current={i === idx ? 'step' : undefined}>
                    <span className="node" aria-hidden="true" />
                    <span className="rail-label">{j.period.split('–').pop().trim() === 'Present' ? 'Now' : j.period.split(' ').pop()}</span>
                  </button>
                </li>
              ))}
            </ol>

            <article className="job" key={job.id}>
              <p className="job-period">{job.period}</p>
              <h3>{job.role}</h3>
              <p className="job-org">{job.org}</p>
              <ul className="job-points">
                {job.bullets.map((b, i) => <li key={i} style={{ '--i': i }}>{b}</li>)}
              </ul>
              <div className="job-foot">
                <Stat {...job.stat} />
                <ul className="badges">{job.tags.map((t) => <TechBadge key={t} name={t} />)}</ul>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}
