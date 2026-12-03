import { useState } from 'react'
import { Link } from 'react-router-dom'
import { whatsappLink } from '../data/site.js'
import { PageHero, Reveal, SectionHead, BookBand } from '../components/ui.jsx'
import Seo from '../components/Seo.jsx'
import { track } from '../lib/track.js'

const factors = [
  { t: 'Size', d: 'Measured roughly in inches. Bigger pieces need more time in the chair.' },
  { t: 'Detail', d: 'Realism and fine shading take far longer than clean linework.' },
  { t: 'Colour', d: 'Colour packing adds time compared with black & grey.' },
  { t: 'Placement', d: 'Ribs, neck, hands and curved areas are slower and trickier to work on.' },
  { t: 'Custom design', d: 'Original artwork includes drawing and revision time with you.' },
  { t: 'Sessions', d: 'Sleeves and back pieces are priced per session or as a full project.' },
]

const sizes = ['Tiny (under 2 in)', 'Small (2–4 in)', 'Medium (palm size)', 'Large (half sleeve / back panel)', 'Full sleeve / full back']
const looks = ['Simple linework / script', 'Fine line with light shading', 'Black & grey realism', 'Colour']
const spots = ['Forearm', 'Upper arm / shoulder', 'Wrist / hand', 'Chest / collarbone', 'Back', 'Leg / calf', 'Ribs / neck', 'Other']

export default function Pricing() {
  const [q, setQ] = useState({ size: sizes[1], look: looks[0], spot: spots[0], idea: '' })
  const set = (k) => (e) => setQ((s) => ({ ...s, [k]: e.target.value }))

  const send = (e) => {
    e.preventDefault()
    const msg = `Hi Magnum Tattoo! Could I get a price estimate?\n\nSize: ${q.size}\nStyle: ${q.look}\nPlacement: ${q.spot}${q.idea ? `\nIdea: ${q.idea}` : ''}\n\n(I'll send a reference image here.)`
    track('generate_lead', { method: 'whatsapp_form', form: 'estimate', page_path: window.location.pathname })
    window.open(whatsappLink(msg), '_blank', 'noopener')
  }

  return (
    <>
      <Seo
        title="Tattoo Price in Ghaziabad — How Much Does a Tattoo Cost?"
        description="How tattoo pricing works at Magnum Tattoo, Indirapuram, Ghaziabad: size, detail, colour and placement. Get a free quote on WhatsApp in minutes."
      />
      <PageHero
        h1="Tattoo prices in Ghaziabad — how pricing works"
        eyebrow="Pricing"
        title={
          <>
            Honest prices. <em>No surprises.</em>
          </>
        }
        intro="Every tattoo is quoted before we start — after we’ve seen your idea, the size and the placement. Here’s what goes into that number."
      />

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="What sets the price" title={<>Six things we <em>look at.</em></>} />
          <div className="card-grid">
            {factors.map((f, i) => (
              <Reveal className="card" key={f.t} delay={(i % 3) * 70}>
                <span className="mono small" style={{ color: 'var(--brass)' }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="h3" style={{ marginTop: 12 }}>
                  {f.t}
                </h3>
                <p style={{ margin: 0 }}>{f.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt" id="estimate">
        <div className="container two-col">
          <Reveal>
            <SectionHead eyebrow="Free estimate" title={<>Get a quote in <em>minutes.</em></>}>
              Pick the closest options, hit send, and attach your reference image in WhatsApp. We reply with a price
              range and a sketch plan — no obligation.
            </SectionHead>
            <ul className="check-list">
              <li>Free consultation and design discussion</li>
              <li>Price confirmed before the needle starts</li>
              <li>Lifetime guarantee included on every tattoo</li>
            </ul>
            <Link to="/offers" className="link-arrow">
              See current offers
            </Link>
          </Reveal>
          <Reveal className="card" delay={120}>
            <form className="form" onSubmit={send}>
              <div className="field">
                <label htmlFor="size">Approx. size</label>
                <select id="size" value={q.size} onChange={set('size')}>
                  {sizes.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="look">Style</label>
                <select id="look" value={q.look} onChange={set('look')}>
                  {looks.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="spot">Placement</label>
                <select id="spot" value={q.spot} onChange={set('spot')}>
                  {spots.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="idea">Your idea (optional)</label>
                <textarea id="idea" value={q.idea} onChange={set('idea')} placeholder="e.g. Shiva portrait with trishul on forearm" />
              </div>
              <button className="btn btn-primary" type="submit">
                Get my estimate on WhatsApp
              </button>
            </form>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container two-col">
          <Reveal>
            <p className="big-quote">
              The cheapest tattoo is the one you <em>never</em> have to cover up.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <p className="lead">
              We use single-use needles, quality inks and give every piece the time it needs. That’s what you are
              paying for — and why clients come back for their 5th, 10th and 21st tattoo.
            </p>
            <Link to="/journal/tattoo-cost-ghaziabad" className="link-arrow">
              Read: how tattoo pricing works in Delhi NCR
            </Link>
          </Reveal>
        </div>
      </section>

      <BookBand />
    </>
  )
}
