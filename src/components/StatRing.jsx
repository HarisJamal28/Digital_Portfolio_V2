import { useInView, useCountUp } from '../hooks/useMotion.js'

// A counter inside an OPEN arc (270°). The track and the fill both leave the same gap,
// so the eye closes the circle by itself (law of closure).
const R = 46
const C = 2 * Math.PI * R
const ARC = C * 0.75

export default function StatRing({ value, max, label, suffix = '' }) {
  const [ref, inView] = useInView(0.4)
  const shown = useCountUp(value, inView, 1700)
  const fill = Math.min(1, (shown || 0) / max)
  return (
    <div className="stat-ring" ref={ref}>
      <svg viewBox="0 0 120 120" width="120" height="120" aria-hidden="true">
        <g transform="rotate(135 60 60)">
          <circle cx="60" cy="60" r={R} fill="none" className="ring-track" strokeWidth="6" strokeLinecap="round" strokeDasharray={`${ARC} ${C}`} />
          <circle cx="60" cy="60" r={R} fill="none" className="ring-fill" strokeWidth="6" strokeLinecap="round" strokeDasharray={`${ARC * fill} ${C}`} />
        </g>
      </svg>
      <span className="ring-num">{shown}{suffix}</span>
      <span className="ring-label">{label}</span>
    </div>
  )
}
