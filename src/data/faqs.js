export const faqGroups = [
  {
    title: 'Before your tattoo',
    items: [
      { q: 'How old do I need to be?', a: 'You must be 18 or older with a valid government photo ID. We do not tattoo minors, even with parental consent.' },
      { q: 'Do I need an appointment or can I walk in?', a: 'Walk-ins are welcome for small tattoos and piercings when an artist is free. For anything medium or large, book ahead on WhatsApp or call so we can block enough time.' },
      { q: 'Can I bring my own design?', a: 'Yes. We will adapt it so it works on skin and fits your body, or create something fully custom from your idea. Screenshots from Instagram or Pinterest are a great starting point.' },
      { q: 'Is the consultation free?', a: 'Yes. Design discussion, placement and a quote are free, in the studio or over WhatsApp.' },
      { q: 'How should I prepare?', a: 'Sleep well, eat a full meal 1–2 hours before, drink water, and avoid alcohol for 24 hours. Wear clothes that give easy access to the area.' },
      { q: 'Can I get a tattoo if I have allergies or sensitive skin?', a: 'Usually yes — tell us beforehand. If you have known allergies, a skin condition, diabetes, a blood disorder, or are pregnant, check with your doctor first.' },
    ],
  },
  {
    title: 'Cost & booking',
    items: [
      { q: 'How much does a tattoo cost?', a: 'It depends on size, detail, colour, placement and session time. See our pricing guide, or send your reference on WhatsApp for a clear quote before you commit.' },
      { q: 'Do you have any offers?', a: 'We run limited-slot offers such as our 3 mini tattoos combo. Check the offers page or ask on WhatsApp for this month’s deal.' },
      { q: 'Do I need to pay a deposit?', a: 'For larger custom pieces we may ask for a small booking amount to reserve the artist’s time and start the design. It is adjusted in your final bill.' },
    ],
  },
  {
    title: 'During the session',
    items: [
      { q: 'Does it hurt?', a: 'Most people describe it as a hot scratch. Bony and thin-skinned areas (ribs, spine, ankles, inner elbow) hurt more; outer arm, calf and thigh hurt less. We take breaks whenever you need.' },
      { q: 'Is it safe and hygienic?', a: 'Yes. Single-use needles and cartridges, fresh gloves, barrier film on machines and surfaces, and a new setup opened in front of you for every client.' },
      { q: 'How long will it take?', a: 'A small tattoo is typically under an hour. Palm-sized detailed work can take 2–4 hours, and sleeves or back pieces are split across several sessions.' },
      { q: 'Can I bring a friend?', a: 'Yes, one companion is welcome in the room.' },
    ],
  },
  {
    title: 'After your tattoo',
    items: [
      { q: 'How long does a tattoo take to heal?', a: 'The surface heals in about 2–3 weeks; deeper skin settles over 4–6 weeks. See our aftercare guide for day-by-day steps.' },
      { q: 'Will my tattoo fade?', a: 'All tattoos soften over time. Sun is the biggest enemy — use sunscreen once healed. Hands, fingers and feet fade fastest.' },
      { q: 'What is the lifetime guarantee?', a: 'If a tattoo done by us needs a touch-up after healing, we fix it. See the lifetime guarantee page for details.' },
      { q: 'Can you cover up or fix an old tattoo?', a: 'Often, yes. Send a clear photo on WhatsApp and we will tell you honestly what is possible.' },
    ],
  },
]

export const allFaqs = faqGroups.flatMap((g) => g.items)
