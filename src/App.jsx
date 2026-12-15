import { useEffect, useState } from 'react'
import AvatarStage from './components/AvatarStage.jsx'
import Nav from './components/Nav.jsx'
import Dock from './components/Dock.jsx'
import Hero from './components/Hero.jsx'
import Experience from './components/Experience.jsx'
import Projects from './components/Projects.jsx'
import Stack from './components/Stack.jsx'
import Certificates from './components/Certificates.jsx'
import Contact from './components/Contact.jsx'
import Particles from './components/Particles.jsx'
import { SpotlightProvider } from './components/Spotlight.jsx'
import { useCursorGaze } from './hooks/useCursorGaze.js'
import { SECTIONS } from './data.js'

export default function App() {
  const pointer = useCursorGaze()
  const [activeIndex, setActiveIndex] = useState(0)

  // One scroll listener: which section holds the middle of the screen, and page progress.
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const mid = window.innerHeight * 0.5
      let found = 0
      SECTIONS.forEach((s, i) => {
        const el = document.getElementById(s.id)
        if (!el) return
        const r = el.getBoundingClientRect()
        if (r.top <= mid && r.bottom > mid) found = i
      })
      setActiveIndex(found)
      document.documentElement.dataset.section = SECTIONS[found].id
      const max = document.documentElement.scrollHeight - window.innerHeight
      document.documentElement.style.setProperty('--progress', max > 0 ? (window.scrollY / max).toFixed(4) : '0')
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf) }
  }, [])

  const side = SECTIONS[activeIndex].side

  return (
    <SpotlightProvider>
      <Particles />
      <AvatarStage pointer={pointer} side={side} />
      <Nav active={SECTIONS[activeIndex].id} />
      <main>
        <Hero />
        <Experience />
        <Projects />
        <Stack />
        <Certificates />
        <Contact />
      </main>
      <Dock activeIndex={activeIndex} />
    </SpotlightProvider>
  )
}
