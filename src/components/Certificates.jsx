import { BADGES, CERTS, CERT_GROUPS } from '../data.js'
import { asset } from '../config.js'
import Reveal from './Reveal.jsx'
import { useSpotlight } from './Spotlight.jsx'

export default function Certificates() {
  const sp = useSpotlight()
  return (
    <section id="certificates" className="section certs" data-side="right">
      <div className="content">
        <Reveal as="h2">Certificates</Reveal>
        <Reveal as="p" className="intro" delay={60}>Select a certificate to read its details.</Reveal>
        {CERT_GROUPS.map((g) => (
          <div className="cert-group" key={g.id}>
            <Reveal as="h3" className="cert-group-title">{g.title}</Reveal>
            <ul className="grid cert-grid">
              {CERTS.filter((c) => c.group === g.id).map((c, i) => (
                <Reveal as="li" key={c.id} delay={(i % 2) * 80} className="card cert">
                  <button type="button" onClick={() => sp.open({ kind: 'cert', cert: c })}>
                    <span className="cert-thumb"><img src={asset(c.thumb)} alt="" loading="lazy" /></span>
                    <span className="cert-text">
                      <b>{c.title}</b>
                      <span>{c.issuer}</span>
                      <span className="mono">{c.date}</span>
                    </span>
                  </button>
                </Reveal>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Small badges on the far-right edge, clear of the avatar's face. */}
      <div className="floaters" aria-hidden="true">
        <div className="floaters-inner">
          {BADGES.map((b) => (
            <span key={b.id} className="floater" style={{ left: `${b.x}%`, top: `${b.y}%`, '--depth': b.depth, '--dur': `${b.dur}s`, '--delay': `${b.delay}s`, width: b.size }}>
              <img src={asset(b.src)} alt="" />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
