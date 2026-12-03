import { artists } from '../data/artists.js'
import { whatsappLink } from '../data/site.js'
import { PageHero, Reveal, BookBand } from '../components/ui.jsx'
import Seo from '../components/Seo.jsx'

export default function Artists() {
  return (
    <>
      <Seo
        title="Our Tattoo Artists"
        description="Meet the tattoo artists and piercers at Magnum Tattoo Studio, Indirapuram, Ghaziabad — custom design, realism, fine line and piercing."
      />
      <PageHero
        h1="Tattoo artists in Indirapuram, Ghaziabad"
        eyebrow="The crew"
        title={
          <>
            Not just artists — <em>storytellers.</em>
          </>
        }
        intro="Every client is matched with the artist whose style fits their idea. Here are the people behind the machines."
      />

      <section className="section">
        <div className="container artist-grid">
          {artists.map((a, i) => (
            <Reveal className="artist-card" key={a.slug} delay={i * 90}>
              <div className="artist-photo">
                {a.photo ? (
                  <img src={a.photo} alt={a.name} loading="lazy" />
                ) : (
                  <>
                    <img src="/images/logo-mark-black.png" alt="" className="artist-photo-mark" />
                    <span className="artist-initial">{a.name[0]}</span>
                  </>
                )}
              </div>
              <div className="artist-body">
                <p className="eyebrow">{a.role}</p>
                <h2 className="h2" style={{ fontSize: 'clamp(30px,3vw,40px)' }}>
                  {a.name}
                </h2>
                <p className="muted-strong">{a.bio}</p>
                <div className="tag-list">
                  {a.specialities.map((s) => (
                    <span className="tag" key={s}>
                      {s}
                    </span>
                  ))}
                </div>
                {a.quote && (
                  <blockquote className="artist-quote">
                    “{a.quote.text}”<cite>— {a.quote.by}</cite>
                  </blockquote>
                )}
                <a
                  className="link-arrow"
                  href={whatsappLink(`Hi! I'd like to book with ${a.name === 'Studio artists' ? 'one of your artists' : a.name}.`)}
                  target="_blank"
                  rel="noreferrer"
                >
                  Book with {a.name === 'Studio artists' ? 'the team' : a.name}
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <BookBand
        title={<>Not sure who to <em>book?</em></>}
        text="Send us your reference and we will match you with the right artist for the style."
      />
    </>
  )
}
