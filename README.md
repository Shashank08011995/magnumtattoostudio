# Magnum Tattoo Studio & Piercings — website

React 18 + Vite 5 + React Router. Dark "ink & brass" design using the studio's original logo.

## Run
```
npm install
npm run dev      # http://localhost:5173
npm run build    # production files in dist/
```

## Pages (35 URLs)
- Core: / · /about · /services · /gallery · /artists · /piercing · /academy · /reviews · /contact
- Tattoo styles hub: /tattoos + 7 style pages /tattoos/:slug (Shiva & Mahadev, small & minimal, couple, realism, cover-up, blackwork, lettering)
- Conversion: /pricing (with WhatsApp estimate) · /offers · /lifetime-guarantee
- Help & content: /aftercare · /faq · /journal + 4 articles /journal/:slug
- Local area pages: /tattoo-studio-near-noida · -vaishali · -vasundhara · -crossings-republik · -raj-nagar-extension · -east-delhi
- Legal: /privacy-policy · /terms
- See docs/competitor-gap-analysis.md for why each exists.

## Editing content
All studio facts (phones, address, hours, reviews, gallery list, services) live in `src/data/site.js`.
Gallery images: `public/images/work/` — add a file there and an entry in `work` in site.js.
Logo variants: `public/images/logo-*.png`.

## Booking
The contact form opens WhatsApp (+91 84497 16913) with the request pre-filled — no backend needed.

## SEO
- **Pre-rendered:** `npm run build` writes full static HTML for every route (`dist/about.html`, `dist/tattoos/…html`) so Google and link previews see real content; React then hydrates it
- **Marketing playbook:** see `docs/seo-playbook.md` — Google Business, Search Console, reviews, listing fixes
- Per-page title, description, canonical and Open Graph via `src/components/Seo.jsx`
- TattooParlor business schema in `index.html`; FAQ / Article / Service schema on their pages
- `npm run build` regenerates `public/sitemap.xml` and `public/robots.txt` from the data files
- Domain is set once in `src/data/site.js` (`studio.domain`) and in `index.html`

## Deploy on Vercel
1. Push this folder to GitHub, import it in Vercel (framework preset: Vite). Build `npm run build`, output `dist`.
2. Add `magnumtattoostudio.com` and `www.magnumtattoostudio.com` under Project → Domains; point DNS as Vercel shows.
3. `vercel.json` uses `cleanUrls`, so `/about` serves `about.html`; unknown URLs get `404.html` with a real 404 status.
4. Optional env vars (Project → Settings → Environment Variables), see `.env.example`: `VITE_GA_ID`, `VITE_GSC_VERIFICATION`, `VITE_GADS_ID`, `VITE_GADS_LEAD_LABEL`.
5. After launch: submit `/sitemap.xml` in Google Search Console and add the website link on the Google Business profile.

## Content still to fill (marked `TODO (studio)` in code)
- `src/data/artists.js` — artist photos, full names, specialities
- `src/pages/Guarantee.jsx` — confirm guarantee terms
- `src/pages/Offers.jsx` — current offers
- `src/pages/Legal.jsx` — have policies reviewed
