import { Link } from 'react-router-dom'
import { studio, reviews, whatsappLink } from '../data/site.js'
import { styleBySlug } from '../data/styles.js'
import { areas, areaPath } from '../data/areas.js'
import { PageHero, Reveal, SectionHead, Stars, BookBand } from '../components/ui.jsx'
import Seo, { faqJsonLd } from '../components/Seo.jsx'

const dirUrl = (from) =>
  `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(from)}&destination=${encodeURIComponent(
    'Magnum Tattoo Studio & Piercings, Indirapuram, Ghaziabad',
  )}`

export default function Area({ slug }) {
  const area = areas.find((a) => a.slug === slug)
  const main = area.routes[0]
  const picks = area.popular.map((s) => styleBySlug[s])
  // Rotate reviews so each area page shows a different set.
  const start = areas.indexOf(area) * 2
  const shown = [0, 1, 2].map((i) => reviews[(start + i) % reviews.length])
  const nearby = areas.filter((a) => a.slug !== slug)

  return (
    <>
      <Seo title={area.seoTitle} description={area.seoDescription} jsonLd={faqJsonLd(area.faq)} />
      <PageHero
        eyebrow={`Serving ${area.name}`}
        title={area.h1}
        intro={area.intro}
        image="/images/work/in-progress.jpg"
      />

      <section className="section">
        <div className="container two-col">
          <Reveal>
            <SectionHead eyebrow="Getting here" title={<>Closer than <em>you think.</em></>} />
            <div className="area-stat">
              <span className="big">{main.min}</span>
              <span>
                minutes by car from {main.from} — about {main.km} km.
              </span>
            </div>
            <p className="lead" style={{ marginTop: 28 }}>
              {area.tip}
            </p>
          </Reveal>
          <Reveal delay={120}>
            <div className="route-list">
              {area.routes.map((r) => (
                <a className="route" key={r.from} href={dirUrl(r.from)} target="_blank" rel="noreferrer">
                  <strong>From {r.from}</strong>
                  <span className="km">{r.km} km</span>
                  <span className="min">~{r.min} MIN</span>
                </a>
              ))}
            </div>
            <div className="card" style={{ marginTop: 16 }}>
              <h3 className="h3">{studio.name}</h3>
              <p style={{ margin: '12px 0' }}>
                {studio.address.line1}, {studio.address.line2}, {studio.address.line3}
              </p>
              {studio.hours.map((h) => (
                <p key={h.days} style={{ margin: 0 }}>
                  <span className="muted">{h.days}</span> · {h.time}
                </p>
              ))}
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 22 }}>
                <a className="btn btn-primary" href={dirUrl(main.from)} target="_blank" rel="noreferrer">
                  Directions from {area.name}
                </a>
                <a
                  className="btn btn-ghost"
                  href={whatsappLink(`Hi Magnum Tattoo! I'm coming from ${area.name} and would like to book a tattoo.`)}
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp us
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <SectionHead eyebrow={`Popular with ${area.name} clients`} title={<>Most-booked <em>styles.</em></>} />
          <div className="style-grid">
            {picks.map((s) => (
              <Reveal key={s.slug}>
                <Link to={`/tattoos/${s.slug}`} className="style-card">
                  <div className="style-card-img">
                    <img src={s.cover} alt={`${s.name} — Magnum Tattoo near ${area.name}`} loading="lazy" />
                  </div>
                  <div className="style-card-body">
                    <h3 className="h3">{s.name}</h3>
                    <p>{s.headline}</p>
                    <span className="link-arrow">Explore</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split-head">
            <SectionHead eyebrow="4.9★ from 326+ Google reviews" title={<>Why people make <em>the trip.</em></>} />
            <Link to="/reviews" className="btn btn-ghost">
              All reviews
            </Link>
          </div>
          <div className="review-grid">
            {shown.map((r) => (
              <Reveal className="review-card" key={r.name}>
                <Stars />
                <blockquote>“{r.text}”</blockquote>
                <footer>
                  <span className="avatar">{r.name[0]}</span>
                  {r.name} · Google review
                </footer>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-tight section-alt">
        <div className="container two-col">
          <Reveal>
            <SectionHead eyebrow="Quick answers" title={<>Coming from <em>{area.name}?</em></>} />
          </Reveal>
          <Reveal className="faq">
            {area.faq.map((f) => (
              <details key={f.q} open>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <p className="eyebrow">We also welcome clients from</p>
          <div className="area-links">
            {nearby.map((a) => (
              <Link key={a.slug} to={areaPath(a)}>
                Tattoo studio near {a.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <BookBand />
    </>
  )
}
