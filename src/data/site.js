// Studio facts gathered from the Google Business profile and Instagram (@magnumtattooindia).
// Edit here and every page updates.

export const studio = {
  // Live domain — used for canonical URLs, sitemap and social previews.
  domain: 'https://www.magnumtattoostudio.com',
  name: 'Magnum Tattoo Studio & Piercings',
  short: 'Magnum Tattoo',
  tagline: 'We ink whatever you think',
  phones: [
    { label: '+91 84497 16913', tel: '+918449716913' },
    { label: '+91 85955 36579', tel: '+918595536579' },
  ],
  whatsapp: '918449716913',
  email: 'magnumtattooacademy@gmail.com',
  instagram: 'https://www.instagram.com/magnumtattooindia/',
  instagramHandle: '@magnumtattooindia',
  address: {
    line1: 'FF06, Express Garden Market (M Block)',
    line2: 'Opp. Habitat Centre Mall, Vaibhav Khand',
    line3: 'Indirapuram, Ghaziabad, UP 201014',
  },
  // Exact Google Business listing (CID) — opens the profile with reviews, photos and directions.
  mapsUrl: 'https://www.google.com/maps?cid=4070230371454421833',
  mapsEmbed:
    'https://www.google.com/maps?q=Magnum+Tattoo+Studio+%26+Piercings,+Express+Garden,+Indirapuram,+Ghaziabad&z=17&output=embed',
  reviewsUrl: 'https://www.google.com/maps?cid=4070230371454421833',
  hours: [
    { days: 'Monday – Friday', time: '10:30 AM – 9:30 PM' },
    { days: 'Saturday – Sunday', time: '10:30 AM – 10:30 PM' },
  ],
  stats: [
    { value: '4.9', label: 'Google rating' },
    { value: '326+', label: 'Google reviews' },
    { value: '1000+', label: 'Stories inked' },
    { value: '9.9K', label: 'Instagram family' },
  ],
}

export const whatsappLink = (text = '') =>
  `https://wa.me/${studio.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`

export const work = [
  { src: '/images/work/shiva-forearm.jpg', title: 'Mahadev & Nandi', style: 'Realism', placement: 'Forearm', tags: ['spiritual','realism'] },
  { src: '/images/work/lion-rose.jpg', title: 'Lion & Rose', style: 'Realism', placement: 'Forearm', tags: ['realism'] },
  { src: '/images/work/gothic-lilies.jpg', title: 'Gothic Lilies', style: 'Fine line', placement: 'Forearm', tags: ['small-minimal'] },
  { src: '/images/work/viking-sleeve.jpg', title: 'Norse Compass', style: 'Blackwork', placement: 'Forearm', tags: ['blackwork'] },
  { src: '/images/work/red-dragon.jpg', title: 'Crimson Dragon', style: 'Colour', placement: 'Forearm', tags: ['small-minimal'] },
  { src: '/images/work/mountain-compass.jpg', title: 'Adventure', style: 'Blackwork', placement: 'Calf', tags: ['blackwork'] },
  { src: '/images/work/shiva-shoulder.jpg', title: 'Har Har Mahadev', style: 'Realism', placement: 'Shoulder', tags: ['spiritual','realism'] },
  { src: '/images/work/sword.jpg', title: 'Shattered Sword', style: 'Blackwork', placement: 'Forearm', tags: ['blackwork','small-minimal'] },
  { src: '/images/work/bird-branch.jpg', title: 'Songbird', style: 'Fine line', placement: 'Arm', tags: ['small-minimal'] },
  { src: '/images/work/calligraphy-sword.jpg', title: 'Calligraphy & Zulfiqar', style: 'Lettering', placement: 'Forearm', tags: ['lettering','spiritual'] },
  { src: '/images/work/devil-blackwork.jpg', title: 'Little Devil', style: 'Blackwork', placement: 'Arm', tags: ['blackwork'] },
]

export const services = [
  {
    id: 'custom',
    no: '01',
    title: 'Custom Tattoos',
    blurb:
      'Bring an idea, a feeling, a reference or a scribble. We sketch it with you, refine it until it is yours, and ink it with premium, skin-safe pigments.',
    points: ['Free design consultation', 'Black & grey and full colour', 'Single-session to multi-sitting pieces'],
  },
  {
    id: 'realism',
    no: '02',
    title: 'Realism & Portraits',
    blurb:
      'Faces, deities, animals and memories rendered with depth and soft shading — the kind of detail that holds up close.',
    points: ['Portrait & spiritual pieces', 'Smooth black & grey shading', 'Sleeves and half-sleeves'],
  },
  {
    id: 'fineline',
    no: '03',
    title: 'Fine Line & Minimal',
    blurb:
      'Delicate florals, scripts, symbols and dates. Perfect for first tattoos, friendship sets and couple tattoos.',
    points: ['Mini tattoo combos', 'Couple & friends sets', 'Name, date & script work'],
  },
  {
    id: 'coverup',
    no: '04',
    title: 'Cover-ups & Rework',
    blurb:
      'Old ink you have outgrown? We redesign around it, so the new piece hides the past and still looks intentional.',
    points: ['Honest assessment first', 'Custom cover design', 'Faded-tattoo refresh'],
  },
  {
    id: 'piercing',
    no: '05',
    title: 'Piercings',
    blurb:
      'Clean, sterile, precise piercing with quality jewellery, done in a calm room with guidance on healing.',
    points: ['Ear, nose & more', 'Single-use sterile needles', 'Aftercare explained on the spot'],
  },
  {
    id: 'academy',
    no: '06',
    title: 'Tattoo Academy',
    blurb:
      'Learn. Practice. Create. Become an artist — hands-on training in a working studio, from drawing to machine work.',
    points: ['Beginner to professional', 'Hygiene & safety training', 'Real studio experience'],
  },
]

export const reviews = [
  {
    name: 'Samara Mahanta',
    text: 'My favourite tattoo place! Been going there for 5 years. The best quality, best designs and intricate work. I never get tatts done anywhere else — I will forever be loyal to this place.',
  },
  {
    name: 'sharma swati',
    text: 'Incredible experience from start to finish. The studio is spotlessly clean, the vibe is laid back, and the artists are true professionals. My tattoo turned out exactly how I imagined — the detail is insane.',
  },
  {
    name: 'Kishleyy',
    text: 'I have 21 tattoos from this studio and it is pretty obvious why all my tattoos are from here. The studio is hygienic and the artists are really chill — they totally nailed my designs.',
  },
  {
    name: 'Vikram Singh Meena',
    text: 'One of the best tattoo studios. Got a leg tattoo and it came out perfect. Did some customisation with artist Monty — very polite and experienced. Will visit soon for another tattoo.',
  },
  {
    name: 'Siddharth Arora',
    text: 'Absolutely incredible experience from start to finish. Clean, welcoming, great vibe. The artists are super talented, professional and attentive — they really take the time to understand your vision.',
  },
  {
    name: 'Sarthak',
    text: 'Me and my friend got a piercing done. Monty took the time he needed to get it absolutely right and had the patience to deal with both of us. A solid 11/10.',
  },
  {
    name: 'Parvej Salmani',
    text: 'I am visiting here for the third time. The artist is very polite and professional — he helps me merge my imagination with his creation. Highly satisfied.',
  },
  {
    name: 'yash',
    text: 'Very premium ink and amazing artists. Price is also very suitable. Highly recommended.',
  },
  {
    name: 'Aleem Shaikh',
    text: 'Best place for tattoo and piercing in Indirapuram. Abhishek did a great job. Nice staff, neat and clean place.',
  },
  {
    name: 'Saurabh Rai',
    text: 'Monty was so helpful and friendly throughout the process. They took the time to listen to my ideas and gave valuable insights so I got the perfect tattoo.',
  },
  {
    name: 'mayank pratap singh',
    text: 'Good service and reasonable price. Monty is a good artist who will give you a quality tattoo of your choice.',
  },
]

export const reviewHighlights = [
  '“Best experience I ever had — price was very reasonable”',
  '“Good spacious studio with three rooms and 3 artists”',
  '“Crazy people, professionals — love the place”',
]
