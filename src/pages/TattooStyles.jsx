import { Link } from 'react-router-dom'
import { tattooStyles } from '../data/styles.js'
import { PageHero, Reveal, BookBand } from '../components/ui.jsx'
import Seo from '../components/Seo.jsx'

export default function TattooStyles() {
  return (
    <>
      <Seo
        title="Tattoo Styles & Design Ideas in Ghaziabad"
        description="Explore tattoo styles at Magnum Tattoo, Indirapuram: Shiva & Mahadev, small & minimal, couple, realism, cover-up, blackwork and lettering tattoos."
      />
      <PageHero
        h1="Tattoo styles & design ideas — Indirapuram, Ghaziabad"
        eyebrow="Tattoo styles & ideas"
        title={
          <>
            Find your <em>style.</em>
          </>
        }
        intro="From a tiny first tattoo to a full Mahadev sleeve — browse the styles we ink most, with ideas, placements and real work from our chairs."
        image="/images/work/viking-sleeve.jpg"
      />

      <section className="section">
        <div className="container style-grid">
          {tattooStyles.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 3) * 70}>
              <Link to={`/tattoos/${s.slug}`} className="style-card">
                <div className="style-card-img">
                  <img src={s.cover} alt={`${s.name} by Magnum Tattoo`} loading="lazy" />
                </div>
                <div className="style-card-body">
                  <span className="mono small">{String(i + 1).padStart(2, '0')}</span>
                  <h2 className="h3">{s.name}</h2>
                  <p>{s.headline}</p>
                  <span className="link-arrow">Explore</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <BookBand
        title={<>Can’t decide? <em>Ask us.</em></>}
        text="Tell us the meaning, the placement and the vibe. We will suggest a style and sketch options — free."
      />
    </>
  )
}
