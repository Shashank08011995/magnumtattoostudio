import { studio, reviews, reviewHighlights } from '../data/site.js'
import { PageHero, Reveal, Stars, BookBand } from '../components/ui.jsx'
import Seo from '../components/Seo.jsx'

export default function Reviews() {
  return (
    <>
      <Seo title="Reviews — 4.9★ on Google" description="Read what clients say about Magnum Tattoo Studio, Indirapuram — rated 4.9 stars from 326+ Google reviews." />
      <PageHero
        h1="Magnum Tattoo reviews — 4.9★ on Google"
        eyebrow="Reviews"
        title={
          <>
            4.9 stars. <em>326+ voices.</em>
          </>
        }
        intro="What clients say about us on Google — in their own words."
      />

      <section className="section-tight section-alt">
        <div className="container review-quote-big">
          <Reveal>
            <Stars />
            <blockquote>{reviewHighlights[0]}</blockquote>
            <div className="tag-list" style={{ justifyContent: 'center' }}>
              {reviewHighlights.slice(1).map((h) => (
                <span className="tag" key={h}>
                  {h}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="review-grid">
            {reviews.map((r, i) => (
              <Reveal className="review-card" key={r.name} delay={(i % 3) * 70}>
                <Stars />
                <blockquote>“{r.text}”</blockquote>
                <footer>
                  <span className="avatar">{r.name[0]}</span>
                  {r.name} · Google review
                </footer>
              </Reveal>
            ))}
          </div>

          <Reveal className="ig-band">
            <div>
              <p className="eyebrow">Been inked with us?</p>
              <h2 className="h3">Read them all, or leave yours, on Google.</h2>
            </div>
            <a href={studio.reviewsUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
              Open Google reviews
            </a>
          </Reveal>
        </div>
      </section>

      <BookBand />
    </>
  )
}
