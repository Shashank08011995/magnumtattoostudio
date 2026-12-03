// Journal articles — /journal/:slug
// Body is an array of blocks: { h } heading, { p } paragraph, { list: [] } bullets, { table: { head, rows } }.

export const posts = [
  {
    slug: 'first-tattoo-guide',
    title: 'Getting your first tattoo in Ghaziabad: a no-nonsense guide',
    description:
      'Everything to know before your first tattoo — choosing a design and studio, what to expect in the chair, cost, pain and aftercare.',
    date: '2026-11-20',
    read: '6 min',
    cover: '/images/work/bird-branch.jpg',
    body: [
      { p: 'First tattoos are exciting and a little nerve-wracking. This guide covers what we wish every first-timer knew before walking into a studio.' },
      { h: '1. Start with the meaning, then the design' },
      { p: 'The tattoos people love longest usually mean something: a name, a place, a belief, a turning point. Start there, then collect references you like — Pinterest and Instagram screenshots are perfect.' },
      { h: '2. Pick placement before size' },
      { p: 'Placement decides how visible it is at work, how much it hurts and how it ages. Outer forearm, upper arm, calf and shoulder blade are the friendliest first spots.' },
      { h: '3. Choose the studio, not the price' },
      { list: [
        'Check healed work, not only fresh photos, on their Instagram.',
        'Read recent Google reviews — look for words like clean, patient and professional.',
        'Ask to see the needle and cartridge packets opened in front of you.',
        'A good artist will push back if your design is too small to age well.',
      ] },
      { h: '4. What happens on the day' },
      { p: 'You approve the final design, the artist places a stencil, you check it in the mirror, and only then does the needle start. Small pieces take under an hour.' },
      { h: '5. Aftercare is half the result' },
      { p: 'Keep it clean, moisturise thinly, avoid swimming and direct sun for 2–3 weeks, and don’t pick at the flakes. Our aftercare page has the full routine.' },
    ],
  },
  {
    slug: 'tattoo-pain-chart',
    title: 'Tattoo pain chart: which placements hurt the most?',
    description:
      'A simple, honest pain chart for tattoo placements — from easiest (outer arm, calf) to toughest (ribs, spine, feet) — plus tips to make it easier.',
    date: '2026-11-08',
    read: '4 min',
    cover: '/images/work/in-progress.jpg',
    body: [
      { p: 'Pain is personal, but some places are consistently easier than others. The rule of thumb: more muscle and fat = less pain; bone and thin skin close to the surface = more.' },
      { table: {
        head: ['Placement', 'Pain level', 'Why'],
        rows: [
          ['Outer forearm / outer upper arm', 'Low', 'Thick skin, good padding'],
          ['Calf / outer thigh', 'Low', 'Muscle and fat cushion the needle'],
          ['Shoulder / upper back', 'Low–medium', 'Thicker skin, few nerve endings'],
          ['Inner forearm / wrist', 'Medium', 'Thinner skin'],
          ['Chest / collarbone', 'Medium–high', 'Bone close to the surface'],
          ['Ankle / foot / hands', 'High', 'Bone and many nerve endings'],
          ['Ribs / spine / inner elbow / knee', 'High', 'Thin skin directly over bone'],
        ],
      } },
      { h: 'How to make it easier' },
      { list: [
        'Eat a proper meal and stay hydrated.',
        'Sleep well the night before; avoid alcohol for 24 hours.',
        'Breathe slowly and ask for breaks — good artists expect it.',
        'Bring headphones and something to distract you for longer sessions.',
      ] },
    ],
  },
  {
    slug: 'tattoo-cost-ghaziabad',
    title: 'How much does a tattoo cost in Ghaziabad & Delhi NCR?',
    description:
      'What actually decides tattoo prices in Delhi NCR — size, detail, colour, placement and artist time — and how to get an accurate quote.',
    date: '2026-10-25',
    read: '5 min',
    cover: '/images/work/lion-rose.jpg',
    body: [
      { p: '“How much for a tattoo?” is the most common question we get — and the honest answer is “it depends”. Here is exactly what it depends on.' },
      { h: 'The five things that set the price' },
      { list: [
        'Size — measured roughly in inches; bigger takes longer.',
        'Detail — realism and fine shading take far more time than simple linework.',
        'Colour — colour packing adds time compared with black & grey.',
        'Placement — curved or stretchy areas (ribs, neck) are slower to work on.',
        'Custom design — fully original artwork includes drawing time.',
      ] },
      { h: 'Why the cheapest quote is rarely the cheapest' },
      { p: 'Fixing or covering up a bad tattoo costs more than doing it right the first time. Pay for sterile equipment, quality ink and an artist whose healed work you have seen.' },
      { h: 'Getting an accurate quote' },
      { p: 'Send us your reference image, the placement and roughly how big you want it (a photo of the area with a ruler helps). We will reply with a quote and a sketch plan.' },
    ],
  },
  {
    slug: 'shiva-tattoo-meaning',
    title: 'Shiva tattoo meanings: trishul, third eye, Nandi and more',
    description:
      'What the symbols in a Lord Shiva tattoo mean — trishul, damru, third eye, crescent moon, Nandi, rudraksha and Om — and how to design one respectfully.',
    date: '2026-10-10',
    read: '5 min',
    cover: '/images/work/shiva-shoulder.jpg',
    body: [
      { p: 'Mahadev tattoos are among the most requested designs in India. Each element carries meaning, so it helps to know what you are wearing.' },
      { list: [
        'Trishul — the trident; often read as mastery over the three worlds or the three qualities of nature.',
        'Third eye — insight and the destruction of ignorance.',
        'Crescent moon — time and its cycles.',
        'Damru — the drum of creation and rhythm of the universe.',
        'Nandi — Shiva’s devoted bull; devotion and patience.',
        'Rudraksha — prayer beads linked with Shiva.',
        'Om — the primordial sound.',
      ] },
      { h: 'Designing it respectfully' },
      { p: 'Many clients prefer upper-body placements for deity tattoos. Talk it through with your artist — and pick a size large enough for the face to stay clear as it ages.' },
    ],
  },
]

export const postBySlug = Object.fromEntries(posts.map((p) => [p.slug, p]))
