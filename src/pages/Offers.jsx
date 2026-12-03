import { Link } from 'react-router-dom'
import { whatsappLink } from '../data/site.js'
import { PageHero, Reveal, SectionHead, BookBand } from '../components/ui.jsx'
import Seo from '../components/Seo.jsx'

// TODO (studio): update offers here whenever a new one goes live on Instagram.
const offers = [
  {
    tag: 'Limited slots',
    title: 'Any 3 mini tattoos — one combo price',
    text: 'Minimal, clean, aesthetic. Perfect for first tattoos and friend or couple combos. Slots are limited each month.',
    cta: 'Ask for this month’s price',
    msg: 'Hi! I would like to know about the 3 mini tattoos combo offer.',
    image: '/images/work/bird-branch.jpg',
  },
  {
    tag: 'Couples & friends',
    title: 'Get inked together',
    text: 'Book matching or complementary tattoos in back-to-back slots. Ask us about combo pricing for pairs and groups.',
    cta: 'Plan a couple tattoo',
    msg: 'Hi! We are interested in matching couple / friendship tattoos.',
    image: '/images/work/red-dragon.jpg',
  },
  {
    tag: 'Every tattoo',
    title: 'Lifetime guarantee — included',
    text: 'Our art, our lifetime commitment. Healed touch-ups on our work are on us.',
    cta: 'How it works',
    link: '/lifetime-guarantee',
    image: '/images/work/lion-rose.jpg',
  },
]

export default function Offers() {
  return (
    <>
      <Seo
        title="Tattoo Offers & Deals in Ghaziabad"
        description="Current tattoo offers at Magnum Tattoo, Indirapuram: mini tattoo combos, couple tattoos and a lifetime guarantee on every tattoo."
      />
      <PageHero
        h1="Tattoo offers in Ghaziabad"
        eyebrow="Offers"
        title={
          <>
            Good ink, <em>good deals.</em>
          </>
        }
        intro="Offers change often and slots go fast — follow us on Instagram or message us to grab one."
      />

      <section className="section">
        <div className="container offer-stack">
          {offers.map((o, i) => (
            <Reveal className="offer" key={o.title} delay={i * 60}>
              <div className="offer-copy">
                <p className="eyebrow">{o.tag}</p>
                <h2 className="display-md" style={{ fontSize: 'clamp(32px,4vw,52px)' }}>
                  {o.title}
                </h2>
                <p className="lead">{o.text}</p>
                {o.link ? (
                  <Link to={o.link} className="btn btn-primary">
                    {o.cta}
                  </Link>
                ) : (
                  <a className="btn btn-primary" href={whatsappLink(o.msg)} target="_blank" rel="noreferrer">
                    {o.cta}
                  </a>
                )}
              </div>
              <div className="offer-media" style={{ backgroundImage: `url(${o.image})` }} aria-hidden="true" />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-tight section-alt">
        <div className="container">
          <SectionHead eyebrow="Fine print" title="Offer terms" />
          <ul className="check-list">
            <li>Offers are valid on new bookings while slots last and can’t be combined.</li>
            <li>Combo designs are limited to small, minimal pieces — your artist will confirm what fits.</li>
            <li>18+ only, valid photo ID required.</li>
          </ul>
        </div>
      </section>

      <BookBand />
    </>
  )
}
