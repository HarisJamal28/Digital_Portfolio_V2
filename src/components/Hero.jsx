import { HERO_FACTS, PROFILE } from '../data.js'
import { useSpotlight } from './Spotlight.jsx'
import { useCountUp, useInView } from '../hooks/useMotion.js'

function Fact({ value, suffix, label, go }) {
  const n = useCountUp(value, go, 1800)
  return (
    <li>
      <b>{n}{suffix}</b>
      <span>{label}</span>
    </li>
  )
}

export default function Hero() {
  const [ref, inView] = useInView(0.2)
  const sp = useSpotlight()
  return (
    <section id="hero" className="section hero" data-side="right" ref={ref}>
      <div className="content">
        <h1 aria-label={PROFILE.name}><span className="mask"><span data-enter style={{ '--i': 0 }}>Haris Jamal.</span></span></h1>
        <p className="lede" data-enter style={{ '--i': 3 }}>
          I run Blackboard and Moodle for universities, and build the web apps around them.
        </p>
        <p className="sub" data-enter style={{ '--i': 4 }}>
          Associate Consultant, LMS at Tally Marks Consulting. React and MERN developer.
        </p>
        <div className="actions" data-enter style={{ '--i': 5 }}>
          <a className="btn" href="#experience">See my experience</a>
          <button className="btn btn-ghost" onClick={() => sp.open({ kind: 'cv' })}>View CV</button>
        </div>
        <ul className="facts" data-enter style={{ '--i': 6 }}>
          {HERO_FACTS.map((f) => <Fact key={f.label} {...f} go={inView} />)}
        </ul>
      </div>
    </section>
  )
}
