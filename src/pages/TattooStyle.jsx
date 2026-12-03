import { Link, useParams } from 'react-router-dom'
import { styleBySlug, tattooStyles } from '../data/styles.js'
import { studio, work, whatsappLink } from '../data/site.js'
import { PageHero, Reveal, SectionHead, BookBand } from '../components/ui.jsx'
import Seo from '../components/Seo.jsx'
import NotFound from './NotFound.jsx'

export default function TattooStyle() {
  const { slug } = useParams()
  const style = styleBySlug[slug]
  if (!style) return <NotFound />

  const pieces = work.filter((w) => w.tags?.includes(style.tag))
  const others = tattooStyles.filter((s) => s.slug !== slug).slice(0, 3)

  return (
    <>
      <Seo
        title={style.seoTitle}
        description={style.seoDescription}
        image={style.cover}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: style.name,
          serviceType: 'Tattoo',
          areaServed: ['Indirapuram', 'Ghaziabad', 'Noida', 'Delhi NCR'],
          provider: { '@type': 'TattooParlor', name: studio.name, url: studio.domain },
        }}
      />
      <PageHero
        h1={`${style.name} in Indirapuram, Ghaziabad`}
        eyebrow={`${style.name} · Ghaziabad`}
        title={style.headline}
        intro={style.intro}
        image={style.cover}
      />

      <section className="section">
        <div className="container two-col">
          <Reveal>
            <SectionHead eyebrow="Popular ideas" title={<>What people <em>ask for.</em></>} />
            <div className="tag-list">
              {style.ideas.map((i) => (
                <span className="tag" key={i}>
                  {i}
                </span>
              ))}
            </div>
            <h3 className="h3" style={{ margin: '40px 0 14px' }}>
              Best placements
            </h3>
            <div className="tag-list">
              {style.placements.map((p) => (
                <span className="tag tag-quiet" key={p}>
                  {p}
                </span>
              ))}
            </div>
          </Reveal>
          <Reveal className="card" delay={120}>
            <h3 className="h3">Good to know</h3>
            <ul className="check-list" style={{ margin: '8px 0 28px' }}>
              {style.notes.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
            <a
              className="btn btn-primary"
              href={whatsappLink(`Hi Magnum Tattoo! I'm interested in a ${style.name.toLowerCase().replace(/s$/, '')}.`)}
              target="_blank"
              rel="noreferrer"
            >
              Send your idea on WhatsApp
            </a>
          </Reveal>
        </div>
      </section>

      {pieces.length > 0 && (
        <section className="section section-alt">
          <div className="container">
            <div className="split-head">
              <SectionHead eyebrow="From our chairs" title={<>Recent <em>{style.short.toLowerCase()}</em> work.</>} />
              <Reveal>
                <a href={studio.instagram} target="_blank" rel="noreferrer" className="btn btn-ghost">
                  More on Instagram
                </a>
              </Reveal>
            </div>
            <div className="gallery-grid">
              {pieces.map((w, i) => (
                <Reveal key={w.src} delay={(i % 3) * 70}>
                  <Link to="/gallery" className="tile">
                    <img src={w.src} alt={`${w.title} — ${style.name}`} loading="lazy" />
                    <span className="tile-cap">
                      <strong>{w.title}</strong>
                      <span>{w.placement}</span>
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container">
          <Reveal className="plan-strip" style={{ marginBottom: 64 }}>
            <p>
              Not sure about size or placement? <em>Plan it with us.</em>
            </p>
            <Link to={`/consultation?style=${style.slug}`} className="btn btn-primary">
              Free consultation
            </Link>
          </Reveal>
          <SectionHead eyebrow="Keep exploring" title={<>Other <em>styles.</em></>} />
          <div className="style-grid">
            {others.map((s) => (
              <Reveal key={s.slug}>
                <Link to={`/tattoos/${s.slug}`} className="style-card">
                  <div className="style-card-img">
                    <img src={s.cover} alt="" loading="lazy" />
                  </div>
                  <div className="style-card-body">
                    <h3 className="h3">{s.name}</h3>
                    <span className="link-arrow">Explore</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <BookBand />
    </>
  )
}
