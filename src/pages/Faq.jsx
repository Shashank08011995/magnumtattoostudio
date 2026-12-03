import { faqGroups, allFaqs } from '../data/faqs.js'
import { PageHero, Reveal, BookBand } from '../components/ui.jsx'
import Seo, { faqJsonLd } from '../components/Seo.jsx'

export default function Faq() {
  return (
    <>
      <Seo
        title="Tattoo FAQ — Pain, Cost, Healing & Safety"
        description="Answers to common tattoo questions: age limit, pain, cost, hygiene, healing time, cover-ups and the lifetime guarantee at Magnum Tattoo, Ghaziabad."
        jsonLd={faqJsonLd(allFaqs)}
      />
      <PageHero
        h1="Tattoo FAQ"
        eyebrow="FAQ"
        title={
          <>
            Questions, <em>answered.</em>
          </>
        }
        intro="Everything people ask us before, during and after a tattoo. Still unsure? Message us — real humans reply."
      />

      <section className="section">
        <div className="container faq-layout">
          <nav className="faq-toc" aria-label="FAQ sections">
            {faqGroups.map((g) => (
              <a key={g.title} href={`#${g.title.toLowerCase().replace(/[^a-z]+/g, '-')}`}>
                {g.title}
              </a>
            ))}
          </nav>
          <div>
            {faqGroups.map((g) => (
              <Reveal key={g.title} className="faq-group" id={g.title.toLowerCase().replace(/[^a-z]+/g, '-')}>
                <p className="eyebrow">{g.title}</p>
                <div className="faq">
                  {g.items.map((f) => (
                    <details key={f.q}>
                      <summary>{f.q}</summary>
                      <p>{f.a}</p>
                    </details>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <BookBand />
    </>
  )
}
