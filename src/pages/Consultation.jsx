import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { studio, whatsappLink } from '../data/site.js'
import { PageHero, Reveal, SectionHead, BookBand } from '../components/ui.jsx'
import Seo, { faqJsonLd } from '../components/Seo.jsx'
import { track } from '../lib/track.js'

/* ---------- the questions ---------- */
const questions = [
  {
    id: 'goal',
    label: 'What are you planning?',
    short: 'Planning',
    opts: ['My first tattoo', 'Adding to my collection', 'Cover-up / fix an old tattoo', 'Couple or friends set'],
  },
  {
    id: 'theme',
    label: 'What is the idea about?',
    short: 'Idea',
    opts: [
      'Spiritual — Shiva, Om, Mahadev',
      'Name, date or quote',
      'Portrait or realism',
      'Animal, flower or nature',
      'Minimal symbol',
      'Not sure yet',
    ],
  },
  {
    id: 'style',
    label: 'Which look do you like?',
    short: 'Style',
    opts: ['Fine line', 'Black & grey realism', 'Blackwork / geometric', 'Colour', 'Lettering / script', 'Let the artist suggest'],
  },
  {
    id: 'spot',
    label: 'Where on your body?',
    short: 'Placement',
    opts: [
      'Forearm',
      'Wrist / hand',
      'Upper arm / shoulder',
      'Chest / collarbone',
      'Back',
      'Ribs / side',
      'Neck',
      'Leg / calf',
      'Ankle / foot',
      'Not sure',
    ],
  },
  {
    id: 'size',
    label: 'Roughly how big?',
    short: 'Size',
    hint: 'Compare it with things in your pocket.',
    opts: [
      'Coin (about 1 in)',
      'Matchbox (about 2 in)',
      'Bank card (about 3 in)',
      'Palm (4–5 in)',
      'Half sleeve / big panel',
      'Full sleeve / full back',
      'Not sure',
    ],
  },
  {
    id: 'ref',
    label: 'Do you have a reference picture?',
    short: 'Reference',
    opts: ['Yes — I’ll send it on WhatsApp', 'I have a rough sketch', 'No — I need design help'],
  },
  {
    id: 'when',
    label: 'When would you like it done?',
    short: 'When',
    opts: ['This week', 'This month', 'In 2–3 months', 'Just exploring'],
  },
]

/* Style pages link here as /consultation?style=<slug> to pre-fill the planner. */
const fromStyle = {
  'shiva-mahadev-tattoos': { theme: 'Spiritual — Shiva, Om, Mahadev' },
  'small-minimal-tattoos': { style: 'Fine line', theme: 'Minimal symbol' },
  'couple-tattoos': { goal: 'Couple or friends set' },
  'realism-portrait-tattoos': { style: 'Black & grey realism', theme: 'Portrait or realism' },
  'cover-up-tattoos': { goal: 'Cover-up / fix an old tattoo' },
  'blackwork-geometric-tattoos': { style: 'Blackwork / geometric' },
  'name-lettering-tattoos': { style: 'Lettering / script', theme: 'Name, date or quote' },
}

const SENSITIVE = ['Ribs / side', 'Neck', 'Ankle / foot', 'Wrist / hand']
const BIG = ['Half sleeve / big panel', 'Full sleeve / full back']

/** Artist-style advice that reacts to the answers. */
function tipsFor(a) {
  const t = []
  if (a.goal === 'My first tattoo')
    t.push({
      text: 'First tattoo? Forearm, upper arm and calf are the easiest spots to sit for.',
      to: '/journal/first-tattoo-guide',
      link: 'First tattoo guide',
    })
  if (a.goal === 'Cover-up / fix an old tattoo')
    t.push({
      text: 'Send a clear daylight photo of the old tattoo. A cover-up usually needs to be a little bigger and darker than the original.',
      to: '/tattoos/cover-up-tattoos',
      link: 'How cover-ups work',
    })
  if (a.goal === 'Couple or friends set')
    t.push({ text: 'Coming as a pair? Tell us both placements and we will book you back to back.' })
  if (SENSITIVE.includes(a.spot))
    t.push({
      text: `${a.spot} is one of the more sensitive areas. We go at your pace and take breaks whenever you need.`,
      to: '/journal/tattoo-pain-chart',
      link: 'See the pain chart',
    })
  if (a.spot === 'Wrist / hand' || a.spot === 'Ankle / foot')
    t.push({ text: 'Hands and feet fade faster than other spots, so slightly bolder lines last longer there.' })
  if (a.size === 'Coin (about 1 in)' && (a.style === 'Black & grey realism' || a.theme === 'Portrait or realism'))
    t.push({ text: 'Realism needs room for detail. Palm size or bigger keeps faces and shading sharp for years.' })
  else if (a.size === 'Coin (about 1 in)' && a.style === 'Fine line')
    t.push({ text: 'Very tiny fine-line work can soften as skin ages. Going a touch bigger helps it stay crisp.' })
  if (a.theme === 'Name, date or quote' || a.style === 'Lettering / script')
    t.push({
      text: 'Type the exact spelling (and the script, for Hindi or Sanskrit). We confirm every letter with you before inking.',
    })
  if (a.theme === 'Spiritual — Shiva, Om, Mahadev')
    t.push({
      text: 'Spiritual pieces are our most-asked work. Trishul, damru, Nandi or a third eye can make it personal.',
      to: '/journal/shiva-tattoo-meaning',
      link: 'Shiva tattoo meanings',
    })
  if (BIG.includes(a.size))
    t.push({ text: 'Big pieces are split across sessions. We plan the whole project and quote it before we start.' })
  if (a.ref === 'No — I need design help')
    t.push({ text: 'No reference is fine. Tell us the story or feeling behind it and we will sketch options with you.' })
  return t
}

const steps = [
  { k: '01', t: 'Send your brief', d: 'Use the planner above or just message us a photo or an idea. A rough thought is enough.' },
  { k: '02', t: 'We talk it through', d: 'An artist replies with ideas on style, size and placement — plus an honest price range.' },
  { k: '03', t: 'Sketch & approve', d: 'We draw it for your body. You can ask for changes until it feels right.' },
  { k: '04', t: 'Book your slot', d: 'Pick a day that suits you. The price is confirmed before the needle starts.' },
]

const consultFaqs = [
  {
    q: 'Is the tattoo consultation really free?',
    a: 'Yes. Talking through the idea, placement and size, and getting a quote, costs nothing — in the studio or over WhatsApp. There is no obligation to book.',
  },
  {
    q: 'Do I have to come to the studio for a consultation?',
    a: 'No. Most people start on WhatsApp with a reference picture and a few details. You can visit the studio any day to see the space, meet the artists and finalise the design.',
  },
  {
    q: 'What should I send for a quick quote?',
    a: 'A reference picture or sketch, where on your body you want it, the rough size (coin, card, palm), and whether you want black & grey or colour. The planner on this page collects all of it for you.',
  },
  {
    q: 'Can I change the design after seeing the sketch?',
    a: 'Yes. The sketch is a starting point. We adjust it with you until you are happy before anything is inked.',
  },
  {
    q: 'I have no idea what to get. Can you still help?',
    a: 'Absolutely — that is what the consultation is for. Tell us what matters to you and we will suggest styles, symbols and placements that fit.',
  },
]

const empty = Object.fromEntries(questions.map((q) => [q.id, '']))

export default function Consultation() {
  const [ans, setAns] = useState(empty)
  const [name, setName] = useState('')
  const [notes, setNotes] = useState('')

  // Pre-fill from links like /consultation?style=couple-tattoos or ?piece=Lion%20%26%20Rose (client only).
  useEffect(() => {
    const p = new URLSearchParams(window.location.search)
    const preset = fromStyle[p.get('style')]
    if (preset) setAns((a) => ({ ...a, ...preset }))
    const piece = p.get('piece')
    if (piece) setNotes(`I liked “${piece.slice(0, 80)}” in your gallery.`)
  }, [])

  const pick = (id, v) => setAns((a) => ({ ...a, [id]: v }))
  const answered = questions.filter((q) => ans[q.id]).length
  const tips = useMemo(() => tipsFor(ans), [ans])

  const send = (e) => {
    e.preventDefault()
    const lines = [
      'Hi Magnum Tattoo! I’d like a free tattoo consultation.',
      '',
      name ? `Name: ${name}` : null,
      ...questions.filter((q) => ans[q.id]).map((q) => `${q.short}: ${ans[q.id]}`),
      notes ? `Notes: ${notes}` : null,
      '',
      '(Sent from the tattoo planner on your website)',
    ].filter((l) => l !== null)
    track('generate_lead', { method: 'whatsapp_form', form: 'consultation', page_path: window.location.pathname })
    window.open(whatsappLink(lines.join('\n')), '_blank', 'noopener')
  }

  return (
    <>
      <Seo
        title="Free Tattoo Consultation in Indirapuram, Ghaziabad — Plan Your Tattoo"
        description="Not sure what tattoo to get? Plan it in 60 seconds: style, placement and size, with tips from our artists. Free consultation on WhatsApp or in the studio, Indirapuram."
        jsonLd={faqJsonLd(consultFaqs)}
      />
      <PageHero
        h1="Free tattoo consultation in Indirapuram, Ghaziabad"
        eyebrow="Free consultation"
        title={
          <>
            Not sure yet? <em>Let’s plan it.</em>
          </>
        }
        intro="Answer a few taps — idea, style, placement, size — and get artist tips as you go. Your brief opens in WhatsApp, ready to send. Free, and no obligation."
        image="/images/work/gothic-lilies.jpg"
      />

      <section className="section" id="planner">
        <div className="container planner">
          <form className="planner-qs" onSubmit={send} id="planner-form">
            {questions.map((q, qi) => (
              <fieldset className="pq" key={q.id}>
                <legend>
                  <span className="pq-no">{String(qi + 1).padStart(2, '0')}</span>
                  {q.label}
                </legend>
                {q.hint && <p className="pq-hint">{q.hint}</p>}
                <div className="picks">
                  {q.opts.map((o) => (
                    <label className="pick" key={o}>
                      <input
                        type="radio"
                        name={q.id}
                        value={o}
                        checked={ans[q.id] === o}
                        onChange={() => pick(q.id, o)}
                      />
                      <span>{o}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}
            <fieldset className="pq">
              <legend>
                <span className="pq-no">08</span>
                Anything else?
              </legend>
              <div className="form">
                <div className="field">
                  <label htmlFor="pq-name">Your name</label>
                  <input id="pq-name" required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
                </div>
                <div className="field">
                  <label htmlFor="pq-notes">Story, meaning or details (optional)</label>
                  <textarea
                    id="pq-notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. My mother’s name in Hindi with a small lotus, on the inner wrist"
                  />
                </div>
              </div>
            </fieldset>
          </form>

          <aside className="ticket" aria-label="Your consultation brief">
            <div className="ticket-head">
              <span>Consultation brief</span>
              <span>
                {answered}/{questions.length}
              </span>
            </div>
            <div className="ticket-bar" aria-hidden="true">
              <span style={{ width: `${(answered / questions.length) * 100}%` }} />
            </div>
            <dl className="ticket-lines">
              {questions.map((q) => (
                <div key={q.id}>
                  <dt>{q.short}</dt>
                  <dd className={ans[q.id] ? '' : 'is-empty'}>{ans[q.id] || '—'}</dd>
                </div>
              ))}
            </dl>
            <div className="ticket-tips" aria-live="polite">
              <p className="ticket-tips-title">Artist notes</p>
              {tips.length === 0 ? (
                <p className="muted">Tap your answers — tips for your idea show up here.</p>
              ) : (
                <ul>
                  {tips.map((t) => (
                    <li key={t.text}>
                      {t.text}
                      {t.to && (
                        <>
                          {' '}
                          <Link to={t.to}>{t.link} →</Link>
                        </>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <button type="submit" form="planner-form" className="btn btn-primary ticket-send">
              Send my brief on WhatsApp
            </button>
            <p className="form-note">
              Attach your reference photo in the chat. Prefer to talk?{' '}
              <a href={`tel:${studio.phones[0].tel}`}>Call {studio.phones[0].label}</a>
            </p>
          </aside>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <SectionHead eyebrow="How it works" title={<>From idea to ink in <em>four steps.</em></>} />
          <ol className="steps">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.k} delay={i * 80}>
                <span className="steps-no">{s.k}</span>
                <h3 className="h3">{s.t}</h3>
                <p>{s.d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container two-col">
          <SectionHead eyebrow="Consultation FAQ" title={<>Before you <em>message us.</em></>}>
            Still have a question? Ask it on WhatsApp — real people reply, not a bot.
          </SectionHead>
          <Reveal className="faq">
            {consultFaqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </section>

      <BookBand
        title={<>Rather just <em>walk in?</em></>}
        text="Drop by FF06, Express Garden Market, opposite Habitat Centre — open every day from 10:30 AM. Small pieces can often be done the same day."
      />
    </>
  )
}
