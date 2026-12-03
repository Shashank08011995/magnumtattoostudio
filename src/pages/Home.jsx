import { Link } from 'react-router-dom'
import { studio, services, work, reviews } from '../data/site.js'
import { tattooStyles } from '../data/styles.js'
import { Reveal, SectionHead, Stars, BookBand, Marquee } from '../components/ui.jsx'
import Seo, { faqJsonLd } from '../components/Seo.jsx'
import { areas, areaPath } from '../data/areas.js'

const homeFaq = [
  {
    q: 'Where is Magnum Tattoo Studio located?',
    a: 'FF06, first floor, Express Garden Market (M Block), opposite Habitat Centre Mall, Vaibhav Khand, Indirapuram, Ghaziabad 201014 — about 8 minutes from Noida Sector 62 and 12 minutes from Vaishali Metro.',
  },
  {
    q: 'What are your opening hours?',
    a: 'Monday to Friday 10:30 AM – 9:30 PM, Saturday and Sunday 10:30 AM – 10:30 PM. Walk-ins are welcome for small tattoos and piercings.',
  },
  {
    q: 'How much does a tattoo cost at Magnum?',
    a: 'Every tattoo is quoted on size, detail, colour and placement. Send your idea on WhatsApp for a free quote, or ask about our mini-tattoo combo offer.',
  },
  {
    q: 'Is Magnum Tattoo safe and hygienic?',
    a: 'Yes. We use single-use needles and cartridges, fresh gloves and barrier film for every client, with a new setup opened in front of you. Every tattoo also comes with a lifetime guarantee.',
  },
]

export default function Home() {
  const featured = work.slice(0, 9)
  const topReviews = reviews.slice(0, 3)

  return (
    <>
      <Seo
        description="Best-rated tattoo studio in Indirapuram, Ghaziabad — 4.9★ from 326+ Google reviews. Custom, Shiva, realism & fine line tattoos, cover-ups and piercing. Free consultation."
        jsonLd={faqJsonLd(homeFaq)}
      />
      {/* HERO — flash sheet */}
      <section className="hero">
        <div className="container">
          <div className="hero-meta">
            <span>(No. 01) Tattoo & Piercing</span>
            <span>Indirapuram — Ghaziabad</span>
            <span>Walk-ins welcome</span>
            <span>Est. NCR · 1000+ inked</span>
          </div>

          <p className="hero-display">
            <span className="sr-only">We ink whatever you think.</span>
            <span className="hero-line is-right" aria-hidden="true">
              We ink
              <span className="hero-pill">
                <img src="/images/work/shiva-forearm.jpg" alt="" />
              </span>
            </span>
            <span className="hero-line" aria-hidden="true">
              <span className="hero-pill">
                <img src="/images/work/lion-rose.jpg" alt="" />
              </span>
              <em>whatever</em>
            </span>
            <span className="hero-line" aria-hidden="true">
              you think.
              <a className="hero-sticker" href={studio.reviewsUrl} target="_blank" rel="noreferrer" tabIndex={-1}>
                <strong>4.9★</strong>
                <small>
                  326+
                  <br />
                  Google
                </small>
              </a>
            </span>
          </p>

          <div className="hero-foot">
            <Reveal>
              <h1 className="hero-h1">Tattoo & piercing studio in Indirapuram, Ghaziabad</h1>
              <p className="lead">
                Custom tattoos, realism, fine line, cover-ups and piercings — drawn with you, inked by hand in a
                clean, private studio opposite Habitat Centre.
              </p>
            </Reveal>
            <Reveal className="hero-actions">
              <Link to="/consultation" className="btn btn-primary">
                Plan my tattoo — free
              </Link>
              <Link to="/gallery" className="btn btn-ghost">
                See our work →
              </Link>
            </Reveal>
            <Reveal className="hero-visit">
              <p>
                FF06, Express Garden Market
                <br />
                Opp. Habitat Centre, Vaibhav Khand
              </p>
              <p>
                Mon–Fri 10:30 AM – 9:30 PM
                <br />
                Sat–Sun 10:30 AM – 10:30 PM
              </p>
              <p>
                <a href={`tel:${studio.phones[0].tel}`}>{studio.phones[0].label}</a> ·{' '}
                <a href={studio.mapsUrl} target="_blank" rel="noreferrer">
                  Directions
                </a>
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* STATS */}
      <div className="stats">
        {studio.stats.map((s, i) => (
          <Reveal className="stat" key={s.label} delay={i * 80}>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </Reveal>
        ))}
      </div>

      {/* INTRO */}
      <section className="section">
        <div className="container intro-grid">
          <Reveal className="intro-media">
            <img src="/images/work/gothic-lilies.jpg" alt="Gothic lilies fine line tattoo on forearm" />
            <img src="/images/work/in-progress.jpg" alt="Artist tattooing a client with gloved hands" />
          </Reveal>
          <Reveal className="intro-copy" delay={120}>
            <p className="eyebrow">The studio</p>
            <h2 className="h2">
              1000+ stories inked, <em>and still counting.</em>
            </h2>
            <p className="lead">
              Magnum is a working studio of three private rooms and a small crew of artists who care about
              one thing: that you walk out loving what you wear for life.
            </p>
            <ul className="check-list">
              <li>Free design consultation — we sketch it with you</li>
              <li>Single-use needles, sealed cartridges, sterilised stations</li>
              <li>Premium inks and a lifetime guarantee on every tattoo</li>
              <li>Friendly, LGBTQ+ inclusive space — first-timers welcome</li>
            </ul>
            <Link to="/about" className="link-arrow">
              Meet the studio
            </Link>
          </Reveal>
        </div>
      </section>

      <Marquee items={['Realism', 'Fine line', 'Blackwork', 'Spiritual', 'Lettering', 'Cover-ups', 'Piercing']} />

      {/* SERVICES */}
      <section className="section">
        <div className="container">
          <div className="split-head">
            <SectionHead eyebrow="What we do" title={<>Every style, <em>one standard.</em></>} />
            <Reveal>
              <Link to="/services" className="btn btn-ghost">
                All services
              </Link>
            </Reveal>
          </div>
          <div className="svc-list">
            {services.map((s, i) => (
              <Reveal key={s.id} delay={i * 50}>
                <Link
                  to={s.id === 'piercing' ? '/piercing' : s.id === 'academy' ? '/academy' : `/services#${s.id}`}
                  className="svc-row"
                >
                  <span className="mono">{s.no}</span>
                  <h3 className="h3">{s.title}</h3>
                  <p>{s.blurb}</p>
                  <span className="arrow">→</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* STYLES */}
      <section className="section-tight section-alt">
        <div className="container">
          <div className="split-head" style={{ marginBottom: 32 }}>
            <SectionHead eyebrow="Explore by style" title={<>What are you <em>thinking?</em></>} />
            <Reveal>
              <Link to="/tattoos" className="link-arrow">
                All styles
              </Link>
            </Reveal>
          </div>
          <Reveal className="style-chips">
            {tattooStyles.map((s) => (
              <Link key={s.slug} to={`/tattoos/${s.slug}`}>
                {s.name}
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      {/* WORK */}
      <section className="section">
        <div className="container">
          <div className="split-head">
            <SectionHead eyebrow="Fresh from the chair" title={<>Recent <em>work.</em></>}>
              A few pieces from our Instagram. Every one drawn for the person wearing it.
            </SectionHead>
            <Reveal>
              <Link to="/gallery" className="btn btn-ghost">
                Full gallery
              </Link>
            </Reveal>
          </div>
          <div className="work-grid">
            {featured.map((w, i) => (
              <Reveal key={w.src} delay={(i % 4) * 70} className="tile-wrap">
                <Link to="/gallery" className="tile">
                  <img src={w.src} alt={`${w.title} — ${w.style} tattoo on ${w.placement.toLowerCase()}`} loading="lazy" />
                  <span className="tile-cap">
                    <strong>{w.title}</strong>
                    <span>{w.style}</span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROMISES */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Why Magnum" title={<>Ink you can <em>trust.</em></>} />
          <div className="promise-grid">
            <Reveal className="promise">
              <span className="mono">01 — GUARANTEE</span>
              <h3 className="h3">Lifetime guarantee</h3>
              <p>
                Our art, our lifetime commitment. If your tattoo needs a touch-up after healing, we have
                you covered.
              </p>
              <Link to="/lifetime-guarantee" className="link-arrow" style={{ marginTop: 18 }}>
                How it works
              </Link>
            </Reveal>
            <Reveal className="promise" delay={100}>
              <span className="mono">02 — HYGIENE</span>
              <h3 className="h3">Clean. Safe. Sealed.</h3>
              <p>
                Single-use needles and cartridges, barrier-wrapped machines and a fresh setup for every
                client — opened in front of you.
              </p>
            </Reveal>
            <Reveal className="promise" delay={200}>
              <span className="mono">03 — DESIGN</span>
              <h3 className="h3">Yours, not a template</h3>
              <p>
                Bring a reference, a memory or just a feeling. We draw and refine it with you until it is
                exactly right.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="section section-alt">
        <div className="container">
          <div className="split-head">
            <SectionHead eyebrow="4.9 ★ on Google" title={<>Heard in the <em>chair.</em></>} />
            <Reveal>
              <Link to="/reviews" className="btn btn-ghost">
                Read more reviews
              </Link>
            </Reveal>
          </div>
          <div className="review-grid">
            {topReviews.map((r, i) => (
              <Reveal className="review-card" key={r.name} delay={i * 80}>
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

      {/* LOCAL SEO COPY */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Tattoo studio in Ghaziabad" title={<>Why Indirapuram chooses <em>Magnum.</em></>} />
          <Reveal className="seo-copy">
            <p>
              <strong>Magnum Tattoo Studio & Piercings</strong> is a tattoo studio in Indirapuram, Ghaziabad, rated
              4.9 stars by more than 326 clients on Google. We sit on the first floor of Express Garden Market,
              opposite Habitat Centre Mall in Vaibhav Khand — easy to reach from Noida, Vaishali, Vasundhara and East
              Delhi.
            </p>
            <p>
              Our artists draw every piece around your idea: <Link to="/tattoos/shiva-mahadev-tattoos">Shiva and Mahadev tattoos</Link>,{' '}
              <Link to="/tattoos/realism-portrait-tattoos">realistic portraits</Link>,{' '}
              <Link to="/tattoos/small-minimal-tattoos">small and minimal tattoos</Link>,{' '}
              <Link to="/tattoos/couple-tattoos">couple tattoos</Link>,{' '}
              <Link to="/tattoos/name-lettering-tattoos">name and lettering</Link> work, and{' '}
              <Link to="/tattoos/cover-up-tattoos">cover-ups</Link> for old tattoos.
            </p>
            <p>
              Every session uses single-use needles and a fresh sterile setup, and every tattoo comes with our{' '}
              <Link to="/lifetime-guarantee">lifetime guarantee</Link>. We also offer safe{' '}
              <Link to="/piercing">ear, nose and body piercing</Link> and hands-on{' '}
              <Link to="/academy">tattoo training</Link> through the Magnum Academy.
            </p>
            <p>
              Not sure about price? Read <Link to="/pricing">how tattoo pricing works</Link> or send your reference on
              WhatsApp for a free quote. Open every day from 10:30 AM.
            </p>
          </Reveal>

          <div className="two-col" style={{ marginTop: 72 }}>
            <Reveal>
              <p className="eyebrow">Good to know</p>
              <h2 className="h2">
                Quick <em>answers.</em>
              </h2>
              <p className="lead" style={{ marginTop: 18 }}>
                More in our <Link to="/faq">full FAQ</Link>.
              </p>
            </Reveal>
            <Reveal className="faq">
              {homeFaq.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </Reveal>
          </div>

          <Reveal style={{ marginTop: 56 }}>
            <p className="eyebrow">Tattoo studio near you</p>
            <div className="area-links">
              {areas.map((a) => (
                <Link key={a.slug} to={areaPath(a)}>
                  Near {a.name}
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <BookBand
        title={
          <>
            Your story, <em>in ink.</em>
          </>
        }
        text={`Open every day from 10:30 AM. Walk in to FF06, Express Garden Market, or send your idea on WhatsApp and we will reply with a sketch plan and quote.`}
      />
    </>
  )
}
