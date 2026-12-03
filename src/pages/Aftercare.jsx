import { Link } from 'react-router-dom'
import { PageHero, Reveal, SectionHead, BookBand } from '../components/ui.jsx'
import Seo from '../components/Seo.jsx'

const faqs = [
  {
    q: 'How old do I need to be to get a tattoo?',
    a: 'You need to be 18 or older with a valid photo ID. We do not tattoo minors.',
  },
  {
    q: 'Does it hurt?',
    a: 'It feels like a sharp scratch — more on bony areas like ribs, ankles and the spine, less on outer arms and calves. Most people find it very manageable, and we take breaks whenever you need.',
  },
  {
    q: 'How much will my tattoo cost?',
    a: 'Price depends on size, detail, colour and placement. Send us your reference on WhatsApp or come in for a free consultation and we will give you a clear quote before we start.',
  },
  {
    q: 'Can I bring my own design?',
    a: 'Absolutely. We will adapt it so it works on skin and fits your body — or design something completely custom from your idea.',
  },
  {
    q: 'Do you do cover-ups?',
    a: 'Yes. We will look at the old tattoo honestly and design a new piece that hides it while still looking intentional.',
  },
  {
    q: 'How do I prepare for my session?',
    a: 'Sleep well, eat a proper meal, stay hydrated and skip alcohol for 24 hours before. Wear clothes that give easy access to the area.',
  },
]

export default function Aftercare() {
  return (
    <>
      <Seo title="Tattoo Aftercare Guide" description="Day-by-day tattoo aftercare: how to wash, moisturise and protect a new tattoo so it heals bold and clean." />
      <PageHero
        h1="Tattoo aftercare guide"
        eyebrow="Aftercare & FAQ"
        title={
          <>
            Heal it right. <em>Wear it forever.</em>
          </>
        }
        intro="A great tattoo is half artist, half aftercare. Follow these steps for the first few weeks and your ink will heal bold and clean."
        image="/images/work/mountain-compass.jpg"
      />

      <section className="section">
        <div className="container two-col">
          <Reveal>
            <SectionHead eyebrow="Tattoo healing timeline" title={<>The first <em>four weeks.</em></>}>
              Every body heals a little differently, but this is what most people can expect.
            </SectionHead>
          </Reveal>
          <Reveal delay={120}>
            <ol className="timeline">
              <li>
                <span className="mono">First 2–4 hours</span>
                <h3 className="h3">Keep the wrap on</h3>
                <p>Leave the protective film on as advised by your artist, then remove it with clean hands.</p>
              </li>
              <li>
                <span className="mono">Days 1–3</span>
                <h3 className="h3">Wash gently</h3>
                <p>Rinse with lukewarm water and mild unscented soap 2–3 times a day. Pat dry with paper towel.</p>
              </li>
              <li>
                <span className="mono">Days 3–14</span>
                <h3 className="h3">Moisturise thin</h3>
                <p>Apply a very thin layer of the recommended aftercare cream. Peeling and itching are normal — don’t scratch.</p>
              </li>
              <li>
                <span className="mono">Weeks 2–4</span>
                <h3 className="h3">Settle & protect</h3>
                <p>The surface heals; deeper skin keeps settling. Use sunscreen once fully healed to keep lines crisp.</p>
              </li>
            </ol>
          </Reveal>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <SectionHead eyebrow="Quick rules" title={<>Do’s & <em>don’ts.</em></>} />
          <Reveal className="dd">
            <div className="card do">
              <h3 className="h3">Do</h3>
              <ul>
                <li>Wash hands before touching your tattoo</li>
                <li>Wear loose, clean clothing over it</li>
                <li>Drink water and sleep well — it helps healing</li>
                <li>Message us if you have any doubts</li>
              </ul>
            </div>
            <div className="card dont">
              <h3 className="h3">Don’t</h3>
              <ul>
                <li>Pick, scratch or peel flakes</li>
                <li>Swim, sauna or soak in a bath for 2–3 weeks</li>
                <li>Expose it to direct sun while healing</li>
                <li>Over-apply cream — let the skin breathe</li>
              </ul>
            </div>
          </Reveal>
          <Reveal style={{ marginTop: 24 }}>
            <p className="muted small">
              Redness or swelling that gets worse after day 3, heat, pus or fever are not normal — contact us
              and see a doctor. Piercing aftercare is on the <Link to="/piercing" style={{ color: 'var(--brass)' }}>piercing page</Link>.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split-head">
            <SectionHead eyebrow="FAQ" title={<>Questions we <em>hear a lot.</em></>} />
            <Link to="/faq" className="btn btn-ghost">
              All FAQs
            </Link>
          </div>
          <Reveal className="faq">
            {faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </section>

      <BookBand />
    </>
  )
}
