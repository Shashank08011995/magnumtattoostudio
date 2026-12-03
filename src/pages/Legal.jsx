import { studio } from '../data/site.js'
import { PageHero } from '../components/ui.jsx'
import Seo from '../components/Seo.jsx'

// TODO (studio): have these reviewed before launch — they are a sensible starting template.
const docs = {
  privacy: {
    title: 'Privacy Policy',
    description: 'How Magnum Tattoo Studio handles your personal information.',
    sections: [
      ['What we collect', 'This website does not store personal data. When you use the booking or estimate forms, your details are placed into a WhatsApp message that you choose to send to us. At the studio we keep your name, contact number, ID verification (age check) and signed consent form.'],
      ['How we use it', 'Only to arrange your appointment, keep a record of the work done, honour your lifetime guarantee and contact you about your booking. We never sell or share your data with third parties for marketing.'],
      ['Photos', 'We may photograph your finished tattoo for our portfolio and social media. Tell us if you would prefer we don’t — we will always respect that, and we never post faces without permission.'],
      ['Third-party services', 'The site links to WhatsApp, Instagram and Google Maps, and loads fonts from Google Fonts. Those services have their own privacy policies.'],
      ['Contact', `Questions about your data? Email ${studio.email} or call ${studio.phones[0].label}.`],
    ],
  },
  terms: {
    title: 'Terms, Booking & Cancellation Policy',
    description: 'Booking, deposit, cancellation and consent terms at Magnum Tattoo Studio.',
    sections: [
      ['Age & ID', 'You must be 18+ and show valid government photo ID. We refuse service to anyone under the influence of alcohol or drugs.'],
      ['Consent', 'All clients sign a consent form before tattooing or piercing. Please tell us about any medical conditions, allergies, medication or pregnancy.'],
      ['Quotes', 'Quotes are estimates based on the information provided. The final price is confirmed with you before work begins.'],
      ['Booking amount', 'Larger custom pieces may require a booking amount to reserve the artist’s time and begin the design. It is adjusted in your final bill.'],
      ['Rescheduling & cancellation', 'Please give at least 24 hours’ notice to reschedule. Booking amounts may be forfeited for no-shows or late cancellations, as design work has already been done.'],
      ['Design', 'Custom artwork remains the intellectual property of the studio and artist. Final design approval is your responsibility — check spelling and placement carefully.'],
      ['Aftercare & guarantee', 'Healing results depend on following our aftercare instructions. Lifetime guarantee terms are listed on our Lifetime Guarantee page.'],
    ],
  },
}

export default function Legal({ doc }) {
  const d = docs[doc]
  return (
    <>
      <Seo title={d.title} description={d.description} />
      <PageHero eyebrow="Studio policies" title={d.title} />
      <section className="section">
        <div className="container article-narrow article-body">
          {d.sections.map(([h, p]) => (
            <div key={h}>
              <h2 className="h3 article-h">{h}</h2>
              <p>{p}</p>
            </div>
          ))}
          <p className="muted small" style={{ marginTop: 40 }}>
            Last updated: December 2026
          </p>
        </div>
      </section>
    </>
  )
}
