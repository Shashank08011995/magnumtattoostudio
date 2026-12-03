import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { studio, work, whatsappLink } from '../data/site.js'
import { PageHero, Reveal, BookBand } from '../components/ui.jsx'
import Seo from '../components/Seo.jsx'

const styles = ['All', ...Array.from(new Set(work.map((w) => w.style)))]

export default function Gallery() {
  const [filter, setFilter] = useState('All')
  const [open, setOpen] = useState(null)

  const items = useMemo(() => (filter === 'All' ? work : work.filter((w) => w.style === filter)), [filter])

  const step = useCallback(
    (d) => setOpen((i) => (i === null ? null : (i + d + items.length) % items.length)),
    [items.length],
  )

  useEffect(() => {
    if (open === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(null)
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open, step])

  const current = open !== null ? items[open] : null

  return (
    <>
      <Seo title="Tattoo Gallery & Portfolio" description="Recent tattoos by Magnum Tattoo Studio, Indirapuram: Shiva, realism, fine line, blackwork, lettering and more." />
      <PageHero
        h1="Tattoo gallery — Magnum Tattoo Studio, Ghaziabad"
        eyebrow="Gallery"
        title={
          <>
            Healed, fresh <em>&amp; forever.</em>
          </>
        }
        intro="A selection of recent pieces by the Magnum crew. Tap any tattoo to view it larger."
        image="/images/work/shiva-shoulder.jpg"
      />

      <section className="section">
        <div className="container">
          <div className="filters" role="tablist" aria-label="Filter by style">
            {styles.map((s) => (
              <button
                key={s}
                role="tab"
                aria-selected={filter === s}
                className={`chip ${filter === s ? 'is-active' : ''}`}
                onClick={() => setFilter(s)}
              >
                {s}
              </button>
            ))}
          </div>

          <div className="gallery-grid">
            {items.map((w, i) => (
              <Reveal key={w.src} delay={(i % 3) * 70}>
                <button className="tile" onClick={() => setOpen(i)}>
                  <img src={w.src} alt={`${w.title} — ${w.style} tattoo`} loading="lazy" />
                  <span className="tile-cap">
                    <strong>{w.title}</strong>
                    <span>
                      {w.style} · {w.placement}
                    </span>
                  </span>
                </button>
              </Reveal>
            ))}
          </div>

          <Reveal className="ig-band">
            <div>
              <p className="eyebrow">450+ posts and counting</p>
              <h2 className="h3">See every new piece first on Instagram.</h2>
            </div>
            <a href={studio.instagram} target="_blank" rel="noreferrer" className="btn btn-primary">
              Follow {studio.instagramHandle}
            </a>
          </Reveal>
        </div>
      </section>

      {current && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={current.title} onClick={() => setOpen(null)}>
          <button className="lb-btn lb-close" aria-label="Close" onClick={() => setOpen(null)}>
            ✕
          </button>
          <button
            className="lb-btn lb-prev"
            aria-label="Previous"
            onClick={(e) => {
              e.stopPropagation()
              step(-1)
            }}
          >
            ←
          </button>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={current.src} alt={current.title} />
            <figcaption>
              <strong>{current.title}</strong>
              <span className="muted mono small">
                {current.style} · {current.placement}
              </span>
              <span className="lb-ask">
                <a
                  className="btn btn-primary btn-sm"
                  href={whatsappLink(`Hi Magnum Tattoo! I saw “${current.title}” (${current.style}, ${current.placement}) on your website. Could I get something like this?`)}
                  target="_blank"
                  rel="noreferrer"
                >
                  Ask about one like this
                </a>
                <Link className="btn btn-ghost btn-sm" to={`/consultation?piece=${encodeURIComponent(current.title)}`}>
                  Plan my version
                </Link>
              </span>
            </figcaption>
          </figure>
          <button
            className="lb-btn lb-next"
            aria-label="Next"
            onClick={(e) => {
              e.stopPropagation()
              step(1)
            }}
          >
            →
          </button>
        </div>
      )}

      <BookBand title={<>Saw something <em>you love?</em></>} text="Send us a screenshot of any piece and tell us what you would change. We will design a version that is yours." />
    </>
  )
}
