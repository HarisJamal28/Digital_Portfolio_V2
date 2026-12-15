import { useEffect, useRef, useState } from 'react'

const W = 1280, H = 800 // the site renders at desktop size, then is scaled down into the card

// Live, non-interactive preview of a deployed site. The poster image (or a gradient) shows
// first; the iframe fades in once it has loaded and only starts loading when scrolled near.
export default function SitePreview({ url, image, name }) {
  const box = useRef(null)
  const [scale, setScale] = useState(0.3)
  const [load, setLoad] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const el = box.current
    const fit = () => setScale(el.clientWidth / W)
    fit()
    const ro = new ResizeObserver(fit); ro.observe(el)
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setLoad(true); io.disconnect() } }, { rootMargin: '300px' })
    io.observe(el)
    return () => { ro.disconnect(); io.disconnect() }
  }, [])

  return (
    <div className="preview" ref={box}>
      {image ? <img src={image} alt="" loading="lazy" /> : <div className="preview-fallback" aria-hidden="true"><span>{name}</span></div>}
      {load && url && (
        <iframe
          title={`Live preview of ${name}`} src={url} loading="lazy" tabIndex={-1}
          sandbox="allow-scripts allow-same-origin" referrerPolicy="no-referrer"
          className={ready ? 'ready' : ''} onLoad={() => setReady(true)}
          style={{ width: W, height: H, transform: `scale(${scale})` }}
        />
      )}
    </div>
  )
}
