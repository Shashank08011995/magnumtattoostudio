import { Link } from 'react-router-dom'
import { posts } from '../data/posts.js'
import { PageHero, Reveal } from '../components/ui.jsx'
import Seo from '../components/Seo.jsx'

export const fmtDate = (d) =>
  new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })

export default function Journal() {
  const [lead, ...rest] = posts
  return (
    <>
      <Seo
        title="Tattoo Journal — Guides, Ideas & Aftercare"
        description="Tattoo guides from Magnum Tattoo Studio, Ghaziabad: first tattoo tips, pain chart, tattoo cost in Delhi NCR and Shiva tattoo meanings."
      />
      <PageHero
        eyebrow="Journal"
        title={
          <>
            Notes from <em>the studio.</em>
          </>
        }
        intro="Guides, ideas and honest answers — written by the people who do this every day."
      />

      <section className="section">
        <div className="container">
          <Reveal>
            <Link to={`/journal/${lead.slug}`} className="post-lead">
              <div className="post-lead-img">
                <img src={lead.cover} alt="" />
              </div>
              <div>
                <p className="eyebrow">
                  {fmtDate(lead.date)} · {lead.read} read
                </p>
                <h2 className="h2">{lead.title}</h2>
                <p className="lead" style={{ marginTop: 18 }}>
                  {lead.description}
                </p>
                <span className="link-arrow">Read article</span>
              </div>
            </Link>
          </Reveal>

          <div className="post-grid">
            {rest.map((p, i) => (
              <Reveal key={p.slug} delay={i * 80}>
                <Link to={`/journal/${p.slug}`} className="post-card">
                  <div className="post-card-img">
                    <img src={p.cover} alt="" loading="lazy" />
                  </div>
                  <p className="eyebrow">
                    {fmtDate(p.date)} · {p.read}
                  </p>
                  <h3 className="h3">{p.title}</h3>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
