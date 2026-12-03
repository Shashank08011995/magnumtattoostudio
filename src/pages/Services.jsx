import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { services, whatsappLink } from '../data/site.js'
import { PageHero, Reveal, SectionHead, BookBand } from '../components/ui.jsx'
import Seo from '../components/Seo.jsx'

export default function Services() {
  const { hash } = useLocation()

  useEffect(() => {
    if (!hash) return
    const el = document.querySelector(hash)
    if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 60)
  }, [hash])

  return (
    <>
      <Seo title="Tattoo & Piercing Services in Ghaziabad" description="Custom tattoos, realism, fine line, cover-ups, piercing and tattoo training at Magnum Tattoo Studio, Indirapuram, Ghaziabad." />
      <PageHero
        h1="Tattoo & piercing services in Ghaziabad"
        eyebrow="Services"
        title={
          <>
            From first ink to <em>full sleeves.</em>
          </>
        }
        intro="Tattoos in every style, cover-ups, piercings and a hands-on academy — all under one roof in Indirapuram."
        image="/images/work/viking-sleeve.jpg"
      />

      <section className="section">
        <div className="container">
          {services.map((s) => (
            <Reveal key={s.id} as="article" className="svc-detail" id={s.id}>
              <span className="no">{s.no}</span>
              <div>
                <h2 className="h2" style={{ fontSize: 'clamp(30px,3.4vw,44px)' }}>
                  {s.title}
                </h2>
                <p style={{ marginTop: 18 }}>{s.blurb}</p>
                {['custom', 'realism', 'fineline', 'coverup'].includes(s.id) && (
                  <Link to="/tattoos" className="link-arrow">
                    Browse tattoo styles
                  </Link>
                )}
                {s.id === 'piercing' && (
                  <Link to="/piercing" className="link-arrow">
                    Piercing details
                  </Link>
                )}
                {s.id === 'academy' && (
                  <Link to="/academy" className="link-arrow">
                    About the academy
                  </Link>
                )}
              </div>
              <ul>
                {s.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <Reveal className="offer">
            <div className="offer-copy">
              <p className="eyebrow">Studio offer · limited slots</p>
              <h2 className="display-md">
                Any 3 mini tattoos, <em>one price.</em>
              </h2>
              <p className="lead">
                Minimal, clean, aesthetic — perfect for first tattoos and friend or couple combos. Slots
                are limited and the price changes with each drop, so message us for this month’s offer.
              </p>
              <a
                className="btn btn-primary"
                href={whatsappLink('Hi! I would like to know about the 3 mini tattoos combo offer.')}
                target="_blank"
                rel="noreferrer"
              >
                Ask on WhatsApp
              </a>
            </div>
            <div className="offer-media" aria-hidden="true" />
          </Reveal>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <SectionHead eyebrow="The process" title={<>How a session <em>goes.</em></>} />
          <div className="steps">
            <Reveal className="step">
              <h3 className="h3">Consult</h3>
              <p>Share your idea in the studio or on WhatsApp. We talk placement, size, style and price.</p>
            </Reveal>
            <Reveal className="step" delay={80}>
              <h3 className="h3">Design</h3>
              <p>Your artist draws a custom design and refines it with you until it feels right.</p>
            </Reveal>
            <Reveal className="step" delay={160}>
              <h3 className="h3">Ink</h3>
              <p>Stencil, final check in the mirror, then a fresh sterile setup opened in front of you.</p>
            </Reveal>
            <Reveal className="step" delay={240}>
              <h3 className="h3">Heal</h3>
              <p>You leave with aftercare instructions and a lifetime guarantee on the work.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <BookBand />
    </>
  )
}
