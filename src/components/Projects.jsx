import { GITHUB_FALLBACK, PROJECTS, PROFILE } from '../data.js'
import { GITHUB_USER } from '../config.js'
import { useGithubStats } from '../hooks/useMotion.js'
import Reveal from './Reveal.jsx'
import StatRing from './StatRing.jsx'
import SitePreview from './SitePreview.jsx'
import TechBadge from './TechBadge.jsx'

export default function Projects() {
  const gh = useGithubStats(GITHUB_USER, GITHUB_FALLBACK)
  return (
    <section id="projects" className="section projects" data-side="right">
      <div className="content">
        <Reveal as="h2">My Projects</Reveal>
        <Reveal className="rings" delay={80}>
          <StatRing value={gh.repos} max={Math.max(20, gh.repos)} label="public repositories" />
          <StatRing value={gh.languages} max={8} label="languages used" />
          <StatRing value={PROJECTS.length} max={PROJECTS.length + 2} label="projects shown here" />
        </Reveal>

        <ul className="grid">
          {PROJECTS.map((p, i) => (
            <Reveal as="li" key={p.id} delay={(i % 2) * 90} className="card project">
              <div className="shot">
                <SitePreview url={p.site} image={p.image} name={p.name} />
                {p.site && <a className="shot-hit" href={p.site} target="_blank" rel="noreferrer" aria-label={`Open ${p.name} live site`} />}
                <span className={`type-tag ${p.type === 'FullStack' ? 'full' : ''}`}>{p.type}</span>
                <i className="c tl" /><i className="c tr" /><i className="c bl" /><i className="c br" />
              </div>
              <div className="project-body">
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
                <ul className="badges">{p.tech.map((t) => <TechBadge key={t} name={t} />)}</ul>
                <div className="project-links">
                  {p.site && <a className="btn btn-small" href={p.site} target="_blank" rel="noreferrer">View Site<span aria-hidden="true"> ↗</span></a>}
                  <a className="link" href={p.repo} target="_blank" rel="noreferrer">View code<span aria-hidden="true"> ↗</span></a>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
        <Reveal as="p" className="more">
          More on <a className="link" href={PROFILE.github} target="_blank" rel="noreferrer">GitHub</a>.
        </Reveal>
      </div>
    </section>
  )
}
