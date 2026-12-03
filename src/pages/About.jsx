import { Link } from 'react-router-dom'
import { studio } from '../data/site.js'
import { PageHero, Reveal, SectionHead, BookBand } from '../components/ui.jsx'
import Seo from '../components/Seo.jsx'

export default function About() {
  return (
    <>
      <Seo title="About the Studio" description="Magnum Tattoo is a tattoo and piercing studio in Indirapuram, Ghaziabad with three private rooms, sterile setups and 1000+ happy clients." />
      <PageHero
        h1="About Magnum Tattoo Studio, Indirapuram"
        eyebrow="About Magnum"
        title={
          <>
            A studio built on <em>stories.</em>
          </>
        }
        intro="Magnum Tattoo is a tattoo and piercing studio in Indirapuram, Ghaziabad — three private rooms, a tight crew of artists, and more than a thousand people who trusted us with their skin."
        image="/images/work/in-progress.jpg"
      />

      <section className="section">
        <div className="container two-col">
          <Reveal>
            <p className="big-quote">
              “We ink <em>whatever</em> you think” isn’t a slogan. It’s the brief we work to, every time.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <p className="lead">
              Some people walk in with a full reference. Others arrive with a name, a date, a song lyric
              or a feeling they can’t put into words yet. Either way, the first thing we do is listen.
            </p>
            <p className="lead">
              From there our artists sketch, adjust and size the design on you before a single needle is
              opened. Clients keep coming back — some have 20+ pieces from us — because the experience is
              calm, honest and spotless, and the work holds up years later.
            </p>
            <Link to="/gallery" className="link-arrow">
              See the work
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <SectionHead eyebrow="How we work" title={<>Four things we <em>never</em> skip.</>} />
          <div className="values">
            <Reveal className="value">
              <h3 className="h3">Consultation first</h3>
              <p>Every tattoo begins with a conversation — placement, size, style and budget, explained clearly.</p>
            </Reveal>
            <Reveal className="value" delay={80}>
              <h3 className="h3">Sterile, every time</h3>
              <p>Single-use needles and cartridges, barrier film on every surface, a fresh setup for every client.</p>
            </Reveal>
            <Reveal className="value" delay={160}>
              <h3 className="h3">Premium ink</h3>
              <p>Quality, skin-safe pigments that heal clean and stay bold — the difference shows in year five.</p>
            </Reveal>
            <Reveal className="value" delay={240}>
              <h3 className="h3">Lifetime guarantee</h3>
              <p>Our art, our lifetime commitment. Healed touch-ups on our work are on us.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container two-col">
          <Reveal>
            <SectionHead eyebrow="The space" title={<>Private rooms. <em>Good energy.</em></>}>
              Our studio sits on the first floor of Express Garden Market, opposite Habitat Centre Mall.
              Three separate rooms mean your session is focused and private, whether it’s a tiny
              first tattoo or a five-hour sleeve sitting.
            </SectionHead>
            <div className="tag-list">
              <span className="tag">3 private rooms</span>
              <span className="tag">Walk-ins welcome</span>
              <span className="tag">LGBTQ+ friendly</span>
              <span className="tag">Open 7 days</span>
            </div>
          </Reveal>
          <Reveal className="card" delay={120}>
            <h3 className="h3">Find us</h3>
            <p>
              {studio.address.line1}
              <br />
              {studio.address.line2}
              <br />
              {studio.address.line3}
            </p>
            {studio.hours.map((h) => (
              <p key={h.days}>
                <span className="muted">{h.days}</span> · {h.time}
              </p>
            ))}
            <a href={studio.mapsUrl} target="_blank" rel="noreferrer" className="link-arrow">
              Open in Google Maps
            </a>
          </Reveal>
        </div>
      </section>

      <BookBand />
    </>
  )
}
