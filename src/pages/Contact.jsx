import { useState } from 'react'
import { studio, whatsappLink } from '../data/site.js'
import { directions } from '../data/areas.js'
import { PageHero, Reveal } from '../components/ui.jsx'
import Seo from '../components/Seo.jsx'
import { track } from '../lib/track.js'

const initial = { name: '', phone: '', service: 'Custom tattoo', size: 'Small (up to 3 in)', date: '', idea: '' }

export default function Contact() {
  const [form, setForm] = useState(initial)
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    const msg = [
      `Hi Magnum Tattoo! I'd like to book a session.`,
      ``,
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Service: ${form.service}`,
      form.service !== 'Piercing' && form.service !== 'Academy enquiry' ? `Size: ${form.size}` : null,
      form.date ? `Preferred date: ${form.date}` : null,
      form.idea ? `Idea: ${form.idea}` : null,
    ]
      .filter((l) => l !== null)
      .join('\n')
    track('generate_lead', { method: 'whatsapp_form', form: 'contact', page_path: window.location.pathname })
    window.open(whatsappLink(msg), '_blank', 'noopener')
  }

  return (
    <>
      <Seo title="Book a Tattoo — Contact & Directions" description="Book a tattoo or piercing at Magnum Tattoo, FF06 Express Garden Market, Indirapuram, Ghaziabad. Call, WhatsApp or walk in." />
      <PageHero
        h1="Book a tattoo in Indirapuram, Ghaziabad"
        eyebrow="Book & contact"
        title={
          <>
            Let’s start <em>your piece.</em>
          </>
        }
        intro="Fill this in and it opens WhatsApp with your request ready to send. Prefer to talk? Call or walk in — we’re open every day."
      />

      <section className="section">
        <div className="container two-col">
          <Reveal className="card">
            <form className="form" onSubmit={submit}>
              <div className="form-row">
                <div className="field">
                  <label htmlFor="name">Your name</label>
                  <input id="name" required value={form.name} onChange={set('name')} autoComplete="name" />
                </div>
                <div className="field">
                  <label htmlFor="phone">Phone</label>
                  <input id="phone" type="tel" required value={form.phone} onChange={set('phone')} autoComplete="tel" />
                </div>
              </div>
              <div className="form-row">
                <div className="field">
                  <label htmlFor="service">Service</label>
                  <select id="service" value={form.service} onChange={set('service')}>
                    <option>Custom tattoo</option>
                    <option>Mini tattoo combo</option>
                    <option>Cover-up / rework</option>
                    <option>Piercing</option>
                    <option>Academy enquiry</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="size">Approx. size</label>
                  <select id="size" value={form.size} onChange={set('size')}>
                    <option>Small (up to 3 in)</option>
                    <option>Medium (palm size)</option>
                    <option>Large (half sleeve / back)</option>
                    <option>Not sure yet</option>
                  </select>
                </div>
              </div>
              <div className="field">
                <label htmlFor="date">Preferred date</label>
                <input id="date" type="date" value={form.date} onChange={set('date')} />
              </div>
              <div className="field">
                <label htmlFor="idea">Your idea</label>
                <textarea
                  id="idea"
                  placeholder="Placement, style, meaning — anything that helps. You can send reference images in the chat."
                  value={form.idea}
                  onChange={set('idea')}
                />
              </div>
              <button type="submit" className="btn btn-primary">
                Send on WhatsApp
              </button>
              <p className="form-note">Nothing is stored on this website — your message goes straight to our WhatsApp.</p>
            </form>
          </Reveal>

          <Reveal className="contact-list" delay={120}>
            <div className="contact-item">
              <p className="eyebrow">Call</p>
              {studio.phones.map((p) => (
                <p key={p.tel} style={{ margin: '0 0 4px' }}>
                  <a href={`tel:${p.tel}`}>{p.label}</a>
                </p>
              ))}
            </div>
            <div className="contact-item">
              <p className="eyebrow">Email</p>
              <a href={`mailto:${studio.email}`}>{studio.email}</a>
            </div>
            <div className="contact-item">
              <p className="eyebrow">Studio</p>
              <p style={{ margin: 0 }}>
                {studio.address.line1}
                <br />
                {studio.address.line2}
                <br />
                {studio.address.line3}
              </p>
              <a href={studio.mapsUrl} target="_blank" rel="noreferrer" className="link-arrow" style={{ fontSize: 15, marginTop: 10 }}>
                Get directions
              </a>
            </div>
            <div className="contact-item">
              <p className="eyebrow">Hours</p>
              {studio.hours.map((h) => (
                <p key={h.days} style={{ margin: '0 0 4px' }}>
                  <span className="muted">{h.days}</span> · {h.time}
                </p>
              ))}
            </div>
            <div className="contact-item">
              <p className="eyebrow">Social</p>
              <a href={studio.instagram} target="_blank" rel="noreferrer">
                Instagram {studio.instagramHandle}
              </a>
            </div>
          </Reveal>
        </div>

        <div className="container" style={{ marginTop: 72 }}>
          <div className="two-col">
            <Reveal>
              <p className="eyebrow">Getting here</p>
              <h2 className="h2">
                Easy to reach from <em>all over NCR.</em>
              </h2>
              <p className="lead" style={{ marginTop: 18 }}>
                Ask your cab or auto for <strong>Habitat Centre, Indirapuram</strong>. We are on the first floor of Express
                Garden Market, right opposite the mall — shop FF06. Nearest metro: Vaishali (Blue Line).
              </p>
            </Reveal>
            <Reveal className="route-list" delay={120}>
              {directions.map((r) => (
                <div className="route" key={r.from}>
                  <strong>{r.from}</strong>
                  <span className="km">{r.km} km</span>
                  <span className="min">~{r.min} MIN</span>
                </div>
              ))}
            </Reveal>
          </div>
          <Reveal className="map-wrap">
            <iframe
              title="Magnum Tattoo Studio on Google Maps"
              src={studio.mapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>
        </div>
      </section>
    </>
  )
}
