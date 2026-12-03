import { studio, whatsappLink } from '../data/site.js'
import { PageHero, Reveal, SectionHead, BookBand } from '../components/ui.jsx'
import Seo from '../components/Seo.jsx'

const modules = [
  { t: 'Drawing & design', d: 'Line, shading, composition and how to turn a client’s idea into a tattooable design.' },
  { t: 'Machines & needles', d: 'Coil and rotary machines, cartridges, needle groupings, voltage and hand speed.' },
  { t: 'Hygiene & safety', d: 'Cross-contamination control, barrier setup, sterilisation and safe disposal.' },
  { t: 'Skin & practice', d: 'Stretch, depth and healing — from synthetic skin to supervised real sessions.' },
  { t: 'Styles', d: 'Lining, black & grey shading, colour packing, lettering and fine line work.' },
  { t: 'Studio & clients', d: 'Consultations, pricing, aftercare guidance, photography and building a portfolio.' },
]

export default function Academy() {
  return (
    <>
      <Seo title="Tattoo Course & Training Academy in Ghaziabad" description="Learn tattooing at Magnum Tattoo Academy, Indirapuram: drawing, machines, hygiene, styles and real studio experience." />
      <PageHero
        h1="Tattoo course & training academy in Ghaziabad"
        eyebrow="Magnum Tattoo Academy"
        title={
          <>
            Learn. Practice. Create. <em>Become an artist.</em>
          </>
        }
        intro="Hands-on tattoo training inside a busy working studio — for beginners who can draw a little and want to go pro."
        image="/images/work/in-progress.jpg"
      />

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="What you’ll learn" title={<>Studio skills, <em>not just theory.</em></>} />
          <div className="card-grid">
            {modules.map((m, i) => (
              <Reveal className="card" key={m.t} delay={(i % 3) * 80}>
                <span className="mono small" style={{ color: 'var(--brass)' }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="h3" style={{ marginTop: 14 }}>
                  {m.t}
                </h3>
                <p style={{ margin: 0 }}>{m.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container two-col">
          <Reveal>
            <SectionHead eyebrow="Who it’s for" title={<>If you can draw, <em>you can start.</em></>}>
              The academy suits art students, self-taught illustrators and anyone serious about tattooing as a
              career. You learn alongside working artists, see real client sessions, and build a portfolio as
              you go.
            </SectionHead>
          </Reveal>
          <Reveal className="card" delay={120}>
            <h3 className="h3">Admissions</h3>
            <p>
              Batches are small so every student gets time on the machine. DM or call us for course
              duration, fees and the next start date.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 24 }}>
              <a
                className="btn btn-primary"
                href={whatsappLink('Hi! I would like details about the Magnum Tattoo Academy course.')}
                target="_blank"
                rel="noreferrer"
              >
                Ask about admissions
              </a>
              <a className="btn btn-ghost" href={`mailto:${studio.email}?subject=Academy%20admission`}>
                Email us
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <BookBand
        title={<>Your first line <em>starts here.</em></>}
        text="Visit the studio to see how we work, meet the artists and ask anything about the course."
      />
    </>
  )
}
