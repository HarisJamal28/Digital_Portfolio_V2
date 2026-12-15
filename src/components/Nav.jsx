import { useState } from 'react'
import { SECTIONS } from '../data.js'
import { useSpotlight } from './Spotlight.jsx'

export default function Nav({ active }) {
  const [open, setOpen] = useState(false)
  const sp = useSpotlight()
  const links = SECTIONS.filter((s) => s.id !== 'hero')
  return (
    <header className="nav">
      <div className="progress" aria-hidden="true" />
      <a className="brand" href="#hero" onClick={() => setOpen(false)}>My Portfolio</a>
      <nav className={`links ${open ? 'open' : ''}`} aria-label="Sections">
        {links.map((s) => (
          <a key={s.id} href={`#${s.id}`} className={active === s.id ? 'on' : ''} onClick={() => setOpen(false)}>{s.label}</a>
        ))}
        <button className="btn btn-small" onClick={() => { setOpen(false); sp.open({ kind: 'cv' }) }}>Download My CV</button>
      </nav>
      <button className="menu-btn" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
        <span /><span />
      </button>
    </header>
  )
}
