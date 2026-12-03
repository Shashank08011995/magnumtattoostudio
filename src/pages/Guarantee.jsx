import { Link } from 'react-router-dom'
import { whatsappLink } from '../data/site.js'
import { PageHero, Reveal, SectionHead, BookBand } from '../components/ui.jsx'
import Seo from '../components/Seo.jsx'

// TODO (studio): confirm these terms match your actual guarantee before going live.
export default function Guarantee() {
  return (
    <>
      <Seo
        title="Lifetime Tattoo Guarantee"
        description="Every tattoo at Magnum Tattoo Studio, Indirapuram comes with a lifetime guarantee. Here is what it covers and how to claim a touch-up."
      />
      <PageHero
        h1="Lifetime tattoo guarantee"
        eyebrow="Lifetime guarantee"
        title={
          <>
            Your art. <em>Our lifetime commitment.</em>
          </>
        }
        intro="Every tattoo we do is backed for life. If something needs fixing after it heals, we fix it."
        image="/images/work/shiva-forearm.jpg"
      />

      <section className="section">
        <div className="container two-col">
          <Reveal>
            <SectionHead eyebrow="What’s covered" title={<>We stand behind <em>every line.</em></>} />
            <ul className="check-list">
              <li>Touch-ups for patchy spots or lines that didn’t hold during healing</li>
              <li>Ink fallout caused by the healing process</li>
              <li>Minor line or shading corrections on our own work</li>
              <li>An honest check-up any time you are unsure how it’s healing</li>
            </ul>
          </Reveal>
          <Reveal className="card" delay={120}>
            <h3 className="h3">Not covered</h3>
            <ul className="check-list" style={{ margin: '8px 0 0' }}>
              <li>Fading from sun exposure or skipped aftercare</li>
              <li>Changes to the design, additions or recolouring</li>
              <li>Tattoos done by other studios (ask about cover-ups)</li>
              <li>Natural ageing of very small or very fine work over many years</li>
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <SectionHead eyebrow="Claiming a touch-up" title={<>Three <em>simple</em> steps.</>} />
          <div className="steps" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
            <Reveal className="step">
              <h3 className="h3">Wait for healing</h3>
              <p>Give it 4–6 weeks so we can see exactly how it has settled.</p>
            </Reveal>
            <Reveal className="step" delay={80}>
              <h3 className="h3">Send a photo</h3>
              <p>WhatsApp us a clear photo in daylight with your name and visit date.</p>
            </Reveal>
            <Reveal className="step" delay={160}>
              <h3 className="h3">Book your slot</h3>
              <p>We book you in with your artist and touch it up.</p>
            </Reveal>
          </div>
          <Reveal style={{ marginTop: 32, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <a
              className="btn btn-primary"
              href={whatsappLink('Hi! I would like to book a touch-up under the lifetime guarantee.')}
              target="_blank"
              rel="noreferrer"
            >
              Request a touch-up
            </a>
            <Link to="/aftercare" className="btn btn-ghost">
              Aftercare guide
            </Link>
          </Reveal>
        </div>
      </section>

      <BookBand />
    </>
  )
}
