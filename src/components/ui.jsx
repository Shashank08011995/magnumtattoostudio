import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { studio, whatsappLink } from '../data/site.js'
import { useCrumbs } from './Seo.jsx'

/** Fades children in once they scroll into view. */
export function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      className={`reveal ${shown ? 'is-in' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

/** Visible breadcrumb trail (schema is added once in Layout). */
export function Crumbs() {
  const crumbs = useCrumbs()
  if (crumbs.length < 2) return null
  return (
    <nav aria-label="Breadcrumb">
      <ol className="crumbs">
        {crumbs.map((c, i) =>
          i === crumbs.length - 1 ? (
            <li key={c.path} aria-current="page">
              {c.name}
            </li>
          ) : (
            <li key={c.path}>
              <Link to={c.path}>{c.name}</Link>
            </li>
          ),
        )}
      </ol>
    </nav>
  )
}

/**
 * Shared hero for inner pages.
 * `h1` = keyword heading for Google (shown small, above the big creative headline).
 * Without it the creative title is the H1.
 */
export function PageHero({ eyebrow, title, intro, image, h1 }) {
  return (
    <section className={`page-hero ${image ? 'has-image' : ''}`}>
      <div className="container page-hero-inner">
        <div className="page-hero-copy">
          <Crumbs />
          {h1 ? <h1 className="eyebrow">{h1}</h1> : <p className="eyebrow">{eyebrow}</p>}
          {h1 ? <p className="display">{title}</p> : <h1 className="display">{title}</h1>}
          {intro && <p className="lead">{intro}</p>}
        </div>
        {image ? (
          <figure className="page-hero-fig tape" aria-hidden="true">
            <img src={image} alt="" />
            <figcaption>
              <span>Magnum · Flash</span>
              <span>Indirapuram</span>
            </figcaption>
          </figure>
        ) : (
          <div className="page-hero-stamp" aria-hidden="true">
            <div>
              <img src="/images/logo-mark-black.png" alt="" />
              <span>
                Est. Indirapuram
                <br />
                Ghaziabad · NCR
              </span>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export function SectionHead({ eyebrow, title, children, align = 'left' }) {
  return (
    <Reveal className={`section-head align-${align}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="h2">{title}</h2>
      {children && <p className="lead">{children}</p>}
    </Reveal>
  )
}

export function Stars({ n = 5 }) {
  return (
    <span className="stars" aria-label={`${n} out of 5 stars`}>
      {'★★★★★'.slice(0, n)}
    </span>
  )
}

/** Closing call-to-action band used on most pages. */
export function BookBand({ title = 'Got an idea? Let’s ink it.', text }) {
  return (
    <section className="book-band">
      <div className="container book-band-inner">
        <Reveal>
          <p className="eyebrow">Free consultation</p>
          <h2 className="display-md">{title}</h2>
          <p className="lead">
            {text ||
              'Walk in, call, or send your reference on WhatsApp. We will sketch it, size it and quote it — no pressure, no obligation.'}
          </p>
        </Reveal>
        <Reveal className="book-band-actions" delay={120}>
          <Link to="/consultation" className="btn btn-primary">
            Free consultation
          </Link>
          <a
            href={whatsappLink('Hi Magnum Tattoo! I have a tattoo idea I would like to discuss.')}
            className="btn btn-ghost"
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp us
          </a>
          <a href={`tel:${studio.phones[0].tel}`} className="btn btn-ghost">
            Call {studio.phones[0].label}
          </a>
        </Reveal>
      </div>
    </section>
  )
}

export function Marquee({ items }) {
  const row = [...items, ...items]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {row.map((t, i) => (
          <span key={i}>
            {t}
            <img src="/images/logo-mark-black.png" alt="" />
          </span>
        ))}
      </div>
    </div>
  )
}
