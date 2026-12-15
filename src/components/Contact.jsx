import { PROFILE } from '../data.js'
import { useSpotlight } from './Spotlight.jsx'
import Reveal from './Reveal.jsx'

const LINKS = [
  { label: 'Email', value: PROFILE.email, href: `mailto:${PROFILE.email}` },
  { label: 'LinkedIn', value: 'harisjamalkhan', href: PROFILE.linkedin },
  { label: 'GitHub', value: 'HarisJamal28', href: PROFILE.github },
]

export default function Contact() {
  const sp = useSpotlight()
  return (
    <section id="contact" className="section contact" data-side="left">
      <div className="content">
        <Reveal as="h2">Contact</Reveal>
        <Reveal as="p" className="lede" delay={60}>
          For LMS work, web development or training, write to me.
        </Reveal>
        <ul className="contact-list">
          {LINKS.map((l, i) => (
            <Reveal as="li" key={l.label} delay={120 + i * 70}>
              <a href={l.href} {...(l.cv ? { onClick: (e) => { e.preventDefault(); sp.open({ kind: 'cv' }) } } : { target: l.href.startsWith('mailto') ? undefined : '_blank', rel: 'noreferrer' })}>
                <span className="contact-label">{l.label}</span>
                <span className="contact-value">{l.value}</span>
                <span className="contact-arrow" aria-hidden="true">→</span>
              </a>
            </Reveal>
          ))}
        </ul>
        <p className="foot">© 2026 Haris Jamal</p>
      </div>
    </section>
  )
}
