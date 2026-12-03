// Local landing pages — /tattoo-studio-near-<slug>
// Distances are Google Maps driving routes to the studio (checked Dec 2026); times are typical, traffic varies.
// Keep each page genuinely different: Google ignores near-duplicate "doorway" pages.

export const areas = [
  {
    slug: 'noida',
    name: 'Noida',
    h1: 'Tattoo studio near Noida',
    seoTitle: 'Tattoo Studio Near Noida Sector 62 — 8 min away',
    seoDescription:
      'Looking for a tattoo studio near Noida? Magnum Tattoo is 2.9 km from Sector 62 in Indirapuram. Rated 4.9★ by 326+ clients. Custom tattoos, cover-ups & piercing.',
    intro:
      'Magnum sits right on the Noida–Indirapuram border — closer to Sector 62 than most studios inside Noida itself. A lot of our clients come over after work from the Sector 62 office belt, or make a weekend trip from central Noida.',
    routes: [
      { from: 'Noida Sector 62', km: 2.9, min: 8 },
      { from: 'Noida Sector 18 Metro', km: 11.8, min: 21 },
    ],
    tip: 'Coming from Sector 62? You can be in the chair in under 15 minutes — perfect for an after-work consultation. We are open until 9:30 PM on weekdays.',
    popular: ['small-minimal-tattoos', 'name-lettering-tattoos', 'couple-tattoos'],
    faq: [
      { q: 'How far is Magnum Tattoo from Noida Sector 62?', a: 'About 2.9 km — roughly 8 minutes by car in normal traffic.' },
      { q: 'Can I come after office hours?', a: 'Yes. We are open until 9:30 PM Monday to Friday and until 10:30 PM on weekends. Message us to hold an evening slot.' },
    ],
  },
  {
    slug: 'vaishali',
    name: 'Vaishali',
    h1: 'Tattoo studio near Vaishali',
    seoTitle: 'Tattoo Studio Near Vaishali Metro, Ghaziabad',
    seoDescription:
      'Tattoo and piercing studio 4.2 km from Vaishali Metro (Blue Line). Magnum Tattoo, Indirapuram — custom, realism, fine line and Shiva tattoos. 4.9★ on Google.',
    intro:
      'Vaishali is one of our biggest neighbourhoods for clients — and the Blue Line makes us easy to reach from anywhere in Delhi. Hop off at Vaishali Metro and it is a short cab or auto ride to Express Garden Market, opposite Habitat Centre.',
    routes: [{ from: 'Vaishali Metro Station', km: 4.2, min: 12 }],
    tip: 'Travelling by metro from Delhi? Take the Blue Line to Vaishali, then a cab or auto to “Habitat Centre, Indirapuram” — we are on the first floor of Express Garden Market, right opposite.',
    popular: ['shiva-mahadev-tattoos', 'realism-portrait-tattoos', 'small-minimal-tattoos'],
    faq: [
      { q: 'How do I reach Magnum Tattoo from Vaishali Metro?', a: 'It is about 4.2 km (around 12 minutes) by cab or auto. Ask for Habitat Centre, Indirapuram — the studio is in Express Garden Market opposite the mall, shop FF06.' },
      { q: 'Do you take walk-ins?', a: 'Yes, for small tattoos and piercings when an artist is free. For bigger pieces, book on WhatsApp first.' },
    ],
  },
  {
    slug: 'vasundhara',
    name: 'Vasundhara',
    h1: 'Tattoo studio near Vasundhara',
    seoTitle: 'Tattoo Studio Near Vasundhara, Ghaziabad — 9 min away',
    seoDescription:
      'Magnum Tattoo is under 4 km from Vasundhara, Ghaziabad. Custom tattoos, cover-ups, mini tattoo combos and piercings in Indirapuram. Rated 4.9★ by 326+ clients.',
    intro:
      'For Vasundhara, we are practically the neighbourhood studio — under 10 minutes away. That makes us easy to visit for a consultation first, then come back for the session when the design is ready.',
    routes: [{ from: 'Vasundhara', km: 3.8, min: 9 }],
    tip: 'Being this close, many Vasundhara clients drop in for a free consultation, take the sketch home to think about it, and book the session later. No pressure.',
    popular: ['small-minimal-tattoos', 'cover-up-tattoos', 'couple-tattoos'],
    faq: [
      { q: 'How far is the studio from Vasundhara?', a: 'About 3.8 km — around 9 minutes by car.' },
      { q: 'Is the consultation free?', a: 'Yes. Design discussion, placement and a quote are free — in person or on WhatsApp.' },
    ],
  },
  {
    slug: 'crossings-republik',
    name: 'Crossings Republik',
    h1: 'Tattoo studio near Crossings Republik',
    seoTitle: 'Tattoo Studio Near Crossings Republik, Ghaziabad',
    seoDescription:
      'Tattoo studio about 20 minutes from Crossings Republik. Magnum Tattoo, Indirapuram: custom tattoos, Shiva tattoos, realism and piercing. 4.9★ on Google.',
    intro:
      'Crossings Republik clients often tell us they tried closer options first. The 20-minute drive to Indirapuram is worth it for clean, sterile setups, artists who draw your design from scratch, and a lifetime guarantee on the work.',
    routes: [{ from: 'Crossings Republik', km: 10.2, min: 20 }],
    tip: 'Making the trip? Send your reference on WhatsApp beforehand so the design is ready when you arrive — you will spend your time in the chair, not waiting.',
    popular: ['shiva-mahadev-tattoos', 'blackwork-geometric-tattoos', 'realism-portrait-tattoos'],
    faq: [
      { q: 'How long does it take to reach from Crossings Republik?', a: 'About 10.2 km, roughly 20 minutes by car outside peak traffic.' },
      { q: 'Can the design be ready before I visit?', a: 'Yes. Send your idea and references on WhatsApp and we will prepare a sketch so your session can start on arrival.' },
    ],
  },
  {
    slug: 'raj-nagar-extension',
    name: 'Raj Nagar Extension',
    h1: 'Tattoo studio near Raj Nagar Extension',
    seoTitle: 'Tattoo Studio Near Raj Nagar Extension, Ghaziabad',
    seoDescription:
      'Magnum Tattoo, Indirapuram is about 23 minutes from Raj Nagar Extension. Custom tattoos, cover-ups, fine line and piercing. Rated 4.9★ by 326+ Google reviewers.',
    intro:
      'Raj Nagar Extension is one of Ghaziabad’s fastest-growing neighbourhoods, and plenty of our regulars make the drive across. They come for the consistency: the same clean setup, the same careful line work, every visit.',
    routes: [{ from: 'Raj Nagar Extension', km: 12.9, min: 23 }],
    tip: 'Weekend sessions are popular with Raj Nagar Extension clients — we stay open until 10:30 PM on Saturdays and Sundays.',
    popular: ['small-minimal-tattoos', 'shiva-mahadev-tattoos', 'name-lettering-tattoos'],
    faq: [
      { q: 'How far is Magnum Tattoo from Raj Nagar Extension?', a: 'About 12.9 km — around 23 minutes by car depending on traffic.' },
      { q: 'Are you open on weekends?', a: 'Yes, 10:30 AM to 10:30 PM on Saturday and Sunday.' },
    ],
  },
  {
    slug: 'east-delhi',
    name: 'East Delhi',
    h1: 'Tattoo studio near East Delhi & Mayur Vihar',
    seoTitle: 'Tattoo Studio Near East Delhi & Mayur Vihar',
    seoDescription:
      'Just across the border from East Delhi: Magnum Tattoo, Indirapuram is ~21 min from Mayur Vihar Phase 1. Custom tattoos, realism & piercing. 4.9★ on Google.',
    intro:
      'For Mayur Vihar, Patparganj and the rest of East Delhi, Indirapuram is often quicker to reach than South Delhi’s studio hubs — with no compromise on hygiene, artistry or guarantees.',
    routes: [{ from: 'Mayur Vihar Phase 1 Metro', km: 10.9, min: 21 }],
    tip: 'Skip the long trip to South Delhi. From Mayur Vihar it is about 21 minutes by car, or take the Blue Line to Vaishali and a short cab from there.',
    popular: ['realism-portrait-tattoos', 'cover-up-tattoos', 'shiva-mahadev-tattoos'],
    faq: [
      { q: 'How far is the studio from Mayur Vihar?', a: 'About 10.9 km from Mayur Vihar Phase 1 Metro — around 21 minutes by car.' },
      { q: 'Can I reach by metro?', a: 'Yes. Take the Blue Line to Vaishali Metro, then a 12-minute cab or auto to Habitat Centre, Indirapuram.' },
    ],
  },
]

export const areaPath = (a) => `/tattoo-studio-near-${a.slug}`

// All driving distances shown on the contact page.
export const directions = [
  { from: 'Noida Sector 62', km: 2.9, min: 8 },
  { from: 'Vasundhara', km: 3.8, min: 9 },
  { from: 'Vaishali Metro Station', km: 4.2, min: 12 },
  { from: 'Ghaziabad Junction (railway station)', km: 9.1, min: 22 },
  { from: 'Crossings Republik', km: 10.2, min: 20 },
  { from: 'Mayur Vihar Phase 1 Metro', km: 10.9, min: 21 },
  { from: 'Noida Sector 18 Metro', km: 11.8, min: 21 },
  { from: 'Raj Nagar Extension', km: 12.9, min: 23 },
]
