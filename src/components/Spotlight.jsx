import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { PROFILE } from '../data.js'
import { asset } from '../config.js'

const Ctx = createContext({ open: () => {} })
export const useSpotlight = () => useContext(Ctx)

const isImg = (f) => /\.(jpe?g|png|webp)$/i.test(f)

function Field({ k, v, mono }) {
  if (!v) return null
  return <div className="sp-field"><dt>{k}</dt><dd className={mono ? 'mono' : ''}>{v}</dd></div>
}

function CertBody({ c }) {
  const file = asset(c.file)
  return (
    <div className="sp-cert">
      <a className="sp-media" href={file} target="_blank" rel="noreferrer" title="Open original file">
        <img src={asset(c.thumb)} alt={`${c.title} certificate`} />
      </a>
      <div className="sp-info">
        <p className="sp-kicker">{c.issuer}</p>
        <h3 id="sp-title">{c.title}</h3>
        <dl>
          <Field k="Issued" v={c.issued} />
          <Field k="Expires" v={c.expires} />
          <Field k="Credential ID" v={c.credId} mono />
        </dl>
        {c.scope && <p className="sp-scope"><b>Scope.</b> {c.scope}</p>}
        {c.skills?.length > 0 && <ul className="badges sp-skills">{c.skills.map((s) => <li className="badge" key={s}>{s}</li>)}</ul>}
        <div className="sp-actions">
          {c.url && <a className="btn btn-small" href={c.url} target="_blank" rel="noreferrer">Verify credential ↗</a>}
          <a className={`btn btn-small ${c.url ? 'btn-ghost' : ''}`} href={file} target="_blank" rel="noreferrer">View original file ↗</a>
        </div>
      </div>
    </div>
  )
}

function CvBody() {
  return (
    <div className="sp-cv">
      <div className="sp-cv-bar">
        <h3 id="sp-title">Curriculum Vitae</h3>
        <div className="sp-actions">
          <a className="btn btn-small" href={PROFILE.cv} download>Download PDF</a>
          <a className="btn btn-small btn-ghost" href={PROFILE.cv} target="_blank" rel="noreferrer">Open in new tab ↗</a>
        </div>
      </div>
      <object className="sp-pdf" data={`${PROFILE.cv}#view=FitH`} type="application/pdf" aria-label="CV">
        <p className="sp-fallback">Your browser can’t show PDFs inline. <a className="link" href={PROFILE.cv} target="_blank" rel="noreferrer">Open the CV</a> or <a className="link" href={PROFILE.cv} download>download it</a>.</p>
      </object>
    </div>
  )
}

export function SpotlightProvider({ children }) {
  const [item, setItem] = useState(null)
  const lastFocus = useRef(null)
  const closeBtn = useRef(null)

  const open = useCallback((it) => { lastFocus.current = document.activeElement; setItem(it) }, [])
  const close = useCallback(() => { setItem(null); lastFocus.current?.focus?.() }, [])

  useEffect(() => {
    if (!item) return
    const onKey = (e) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    closeBtn.current?.focus()
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [item, close])

  return (
    <Ctx.Provider value={{ open }}>
      {children}
      {item && (
        <div className="spotlight" onMouseDown={(e) => e.target === e.currentTarget && close()}>
          <div className={`sp-panel ${item.kind === 'cv' ? 'wide' : ''}`} role="dialog" aria-modal="true" aria-labelledby="sp-title">
            <button className="sp-close" ref={closeBtn} onClick={close} aria-label="Close">×</button>
            {item.kind === 'cv' ? <CvBody /> : <CertBody c={item.cert} />}
          </div>
        </div>
      )}
    </Ctx.Provider>
  )
}
