import { useEffect, useRef } from 'react'
import { EDUCATION, STACK } from '../data.js'
import Reveal from './Reveal.jsx'
import TechBadge, { ICONS, MONOGRAMS } from './TechBadge.jsx'

const MARQUEE = ['React', 'JavaScript', 'Node.js', 'MongoDB', 'Python', 'Moodle', 'SAP', 'Postman', 'Figma', 'Git']

function Strip({ reverse, forwardRef }) {
  const items = [...MARQUEE, ...MARQUEE, ...MARQUEE]
  return (
    <div className="strip" aria-hidden="true">
      <div className={`strip-track ${reverse ? 'rev' : ''}`} ref={forwardRef}>
        {items.map((n, i) => {
          const icon = ICONS[n]
          return (
            <span className="strip-item" key={i}>
              {icon ? <svg viewBox="0 0 24 24" width="30" height="30"><path d={icon.path} fill={`#${icon.hex}`} /></svg> : null}
              {n}
            </span>
          )
        })}
      </div>
    </div>
  )
}

export default function Stack() {
  const a = useRef(null)
  const b = useRef(null)
  const sec = useRef(null)

  // Scroll-linked marquee: the strips slide sideways as the section scrolls past.
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const r = sec.current.getBoundingClientRect()
      const prog = (window.innerHeight - r.top) / (window.innerHeight + r.height) // 0..1 across the pass
      const shift = (prog - 0.5) * 360
      if (a.current) a.current.style.transform = `translateX(${-shift - 200}px)`
      if (b.current) b.current.style.transform = `translateX(${shift - 400}px)`
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf) }
  }, [])

  return (
    <section id="stack" className="section stack" data-side="left" ref={sec}>
      <div className="content">
        <Reveal as="h2">Stack</Reveal>
        <div className="stack-groups">
          {STACK.map((g, i) => (
            <Reveal key={g.group} delay={i * 80} className="stack-group">
              <h3>{g.group}</h3>
              <ul className="badges">{g.items.map((n) => <TechBadge key={n} name={n} />)}</ul>
            </Reveal>
          ))}
        </div>

        <div className="strips">
          <Strip forwardRef={a} />
          <Strip reverse forwardRef={b} />
        </div>

        <Reveal className="edu">
          <h3>Education</h3>
          <ul>
            {EDUCATION.map((e) => (
              <li key={e.school}>
                <b>{e.degree}</b>
                <span>{e.school}</span>
                <span className="mono">{[e.when, e.note].filter(Boolean).join(' · ')}</span>
              </li>
            ))}
          </ul>
          <p className="langs">Fluent in English, Urdu and Pashto.</p>
        </Reveal>
      </div>
    </section>
  )
}
export { MONOGRAMS }
