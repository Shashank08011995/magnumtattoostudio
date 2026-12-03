import { whatsappLink } from '../data/site.js'
import { PageHero, Reveal, SectionHead, BookBand } from '../components/ui.jsx'
import Seo from '../components/Seo.jsx'

const placements = [
  { title: 'Ear', items: ['Lobe', 'Upper lobe', 'Helix', 'Forward helix', 'Tragus', 'Conch', 'Daith', 'Industrial'] },
  { title: 'Face', items: ['Nostril', 'Septum', 'Eyebrow', 'Lip / labret'] },
  { title: 'Body', items: ['Navel', 'Tongue', 'Ask us about others'] },
]

export default function Piercing() {
  return (
    <>
      <Seo title="Ear, Nose & Body Piercing in Indirapuram" description="Safe, sterile needle piercing in Indirapuram, Ghaziabad — ear, nose, helix, septum and more, with aftercare guidance." />
      <PageHero
        h1="Ear, nose & body piercing in Indirapuram, Ghaziabad"
        eyebrow="Piercing"
        title={
          <>
            Clean. Safe. Stylish. <em>Pierced.</em>
          </>
        }
        intro="Precise, sterile piercings with quality jewellery — done calmly, explained clearly, and healed right."
      />

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Placements" title={<>Pick your <em>spot.</em></>}>
            Not sure what suits you? Come in and we will help you plan a curated ear or a single statement piece.
          </SectionHead>
          <div className="card-grid">
            {placements.map((p, i) => (
              <Reveal className="card" key={p.title} delay={i * 80}>
                <h3 className="h3">{p.title}</h3>
                <div className="tag-list">
                  {p.items.map((it) => (
                    <span className="tag" key={it}>
                      {it}
                    </span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container two-col">
          <Reveal>
            <SectionHead eyebrow="Safety first" title={<>Every piercing, <em>sterile.</em></>}>
              We use single-use sterile needles — never piercing guns — and fresh gloves for every client.
              Jewellery is cleaned and sealed before it goes in.
            </SectionHead>
            <a
              className="btn btn-primary"
              href={whatsappLink('Hi! I would like to book a piercing.')}
              target="_blank"
              rel="noreferrer"
            >
              Book a piercing
            </a>
          </Reveal>
          <Reveal delay={120}>
            <ol className="timeline">
              <li>
                <span className="mono">Step 1</span>
                <h3 className="h3">Choose & mark</h3>
                <p>We help you pick placement and jewellery, then mark it so you can check it in the mirror.</p>
              </li>
              <li>
                <span className="mono">Step 2</span>
                <h3 className="h3">Pierce</h3>
                <p>A single, quick, sterile needle pass. Most people say it’s over before they’ve noticed.</p>
              </li>
              <li>
                <span className="mono">Step 3</span>
                <h3 className="h3">Aftercare</h3>
                <p>Clear instructions to take home — and we’re a message away if anything feels off while healing.</p>
              </li>
            </ol>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Healing" title={<>Piercing <em>aftercare.</em></>} />
          <Reveal className="dd">
            <div className="card do">
              <h3 className="h3">Do</h3>
              <ul>
                <li>Clean twice a day with sterile saline spray</li>
                <li>Wash hands before touching the area</li>
                <li>Pat dry with clean paper tissue</li>
                <li>Keep hair, phone screens and pillowcases clean</li>
              </ul>
            </div>
            <div className="card dont">
              <h3 className="h3">Don’t</h3>
              <ul>
                <li>Twist, turn or change jewellery early</li>
                <li>Sleep on a fresh ear piercing</li>
                <li>Swim in pools, lakes or the sea while healing</li>
                <li>Use alcohol, hydrogen peroxide or harsh soaps</li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <BookBand title={<>Ready for <em>new metal?</em></>} text="Walk in any day from 10:30 AM, or message us to reserve a time." />
    </>
  )
}
