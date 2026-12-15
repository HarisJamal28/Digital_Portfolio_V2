import { SECTIONS } from '../data.js'

// A thin floor along the bottom: section counter on the left, jump dots on the right.
// The dots are joined by a line, and the line is completed up to the current one.
export default function Dock({ activeIndex }) {
  const s = SECTIONS[activeIndex]
  const pad = (n) => String(n).padStart(2, '0')
  return (
    <footer className="dock">
      <span className="dock-count"><b>{pad(activeIndex + 1)}</b> / {pad(SECTIONS.length)} &nbsp; {s.label}</span>
      <ol className="dock-dots" aria-label="Jump to section">
        {SECTIONS.map((sec, i) => (
          <li key={sec.id} className={i <= activeIndex ? 'done' : ''}>
            <a href={`#${sec.id}`} aria-label={sec.label} aria-current={i === activeIndex ? 'true' : undefined} />
          </li>
        ))}
      </ol>
    </footer>
  )
}
