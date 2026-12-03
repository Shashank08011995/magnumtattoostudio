# Magnum Tattoo — SEO & client-acquisition playbook

The website is built to rank. These steps are what make it *actually* bring clients. Do the "Launch week" items first.

---

## What the website already does (built in)

| Area | What's done |
|---|---|
| Crawlable HTML | Every page is pre-rendered to full HTML at build time — Google, WhatsApp and Instagram previews see real content, not an empty shell |
| Titles & descriptions | Unique per page, keyword first ("Tattoo Studio Near Noida Sector 62 — 8 min away") |
| H1s | One keyword H1 per page ("Shiva & Mahadev Tattoos in Indirapuram, Ghaziabad") |
| Local landing pages | 6 area pages (Noida, Vaishali, Vasundhara, Crossings Republik, Raj Nagar Extension, East Delhi) with real Google Maps distances — no copy-paste doorway pages |
| Style pages | 7 pages targeting high-intent searches (Shiva, small, couple, realism, cover-up, blackwork, lettering) |
| Content | 4 guides (first tattoo, pain chart, cost, Shiva meanings) + 19-question FAQ |
| Schema | TattooParlor (address, geo, hours, phones, areas served), BreadcrumbList on all pages, FAQPage, Article, Service |
| Sitemap | `sitemap.xml` with 35 URLs **plus image entries** for Google Images; `robots.txt` |
| Internal links | Home → styles → areas → journal all cross-link; footer links every style + area page |
| Speed | Static HTML, long-cache headers for assets, lazy-loaded images |
| Lead tracking | Calls, WhatsApp, directions & Instagram clicks tracked as GA4 events (set `VITE_GA_ID`). Form sends (planner, contact, estimate) count as `generate_lead` with a `form` name |
| Consultation planner | `/consultation` — 7 tap questions, live artist tips, sends a ready brief to WhatsApp; style pages and gallery pieces pre-fill it |

---

## Launch week (do these in order)

1. **Deploy on Vercel** and connect `magnumtattoostudio.com` + `www` (see README).
2. **Google Search Console** → add the domain → verify (DNS, or put the HTML-tag code in `VITE_GSC_VERIFICATION`) → *Sitemaps* → submit `https://www.magnumtattoostudio.com/sitemap.xml` → *URL inspection* → request indexing for the home page and the 7 style pages.
3. **Google Analytics 4** → create a property → copy the `G-…` ID into Vercel env var `VITE_GA_ID` → redeploy. In GA4 mark `generate_lead` as a **key event**. This shows exactly how many calls/WhatsApps the site produces.
4. **Google Business Profile** (the #1 driver of walk-ins):
   - Website field → `https://www.magnumtattoostudio.com`
   - Booking/appointment link → `https://www.magnumtattoostudio.com/consultation` (the tattoo planner — it sends a full brief to WhatsApp)
   - Primary category **Tattoo shop**; add secondary **Body piercing shop** and **Tattoo artist** (if available, **Tattoo removal service** only if offered).
   - Services list: add each style (Shiva tattoos, cover-ups, couple tattoos, fine line…) with a one-line description.
   - Products: add the mini-tattoo combo and piercing with photos.
5. **Instagram bio** link → `magnumtattoostudio.com/consultation` (or `/offers` during a promotion). In DMs and story replies, send people the same link — it collects style, placement, size and timing for you.

---

## ⚠️ Fix inconsistent listings (NAP consistency)

Google cross-checks your **N**ame, **A**ddress and **P**hone across the web. During research we found mismatches:

| Where | What it says | Fix to |
|---|---|---|
| Google Business | Magnum Tattoo Studio & Piercings, FF06 Express Garden, Vaibhav Khand | ✅ reference — keep |
| Justdial (main listing) | "Magnum Tattoo Studio & Academy", **Ahinsa Khand 1**, "since 2005" | Update address to FF06, Express Garden Market, Vaibhav Khand |
| Justdial (2nd listing) | "Magnum **Tatto** Studio" (typo), 1 review | Ask Justdial to merge/remove duplicate |
| magicpin | "Indirapuram Habitat Centre" | Update to Express Garden Market (opposite Habitat Centre) |
| Facebook | **Two** pages (300+ and 530+ followers); one lists **+91 74569 07131** | Merge into one page; use 84497 16913 / 85955 36579 everywhere |
| X / Threads | Old handle `magnumtattoo55`, misspelling "Peircing" | Update bio + link to website |

Use exactly this everywhere:
```
Magnum Tattoo Studio & Piercings
FF06, Express Garden Market (M Block), Opp. Habitat Centre Mall,
Vaibhav Khand, Indirapuram, Ghaziabad, Uttar Pradesh 201014
+91 84497 16913
https://www.magnumtattoostudio.com
```

Then add the same listing to: Bing Places, Apple Business Connect, Sulekha, JustDial, magicpin, Fresha / Salonist (booking), IndiaMart (academy).

---

## Reviews engine (biggest ranking factor you control)

- Goal: **+10 Google reviews/month**. 4.9★ with steady new reviews beats 5.0★ with old ones.
- After every session: send the Google review link on WhatsApp the same evening (Business Profile → *Ask for reviews* → copy link).
- Ask clients to **mention the style and area** naturally ("got my Shiva tattoo here, came from Noida") — this text helps rankings.
- **Reply to every review** within 48 hours, including the 1-star one, using the artist's name and the style.

## Google Business posts (weekly, 10 minutes)

- 1 post/week: a fresh healed piece + style name + area ("Mahadev forearm piece for a client from Vaishali").
- Upload 5+ photos/week to the profile (work, studio, team). Geo-relevant, real photos only.
- Seed the Q&A section with the FAQ questions from the website.

## Content calendar (website, 2 articles/month)

Ideas with real search demand in NCR:
- Best placement for a first tattoo (men / women)
- Om, trishul & Mahakal tattoo ideas
- Couple tattoo ideas for anniversaries
- Tattoo in summer: aftercare in Delhi heat
- Can you donate blood after a tattoo? (India rules)
- Cover-up vs laser removal — what's right for you
- Hindi / Sanskrit tattoo ideas and spelling checklist

Add each to `src/data/posts.js`; it is automatically pre-rendered and added to the sitemap.

## Photos

- Replace screenshot images in `public/images/work/` with **original photos** (sharper, better in Google Images).
- Name files descriptively before upload: `shiva-forearm-realism-tattoo-ghaziabad.jpg`.
- Add more work to `work` in `src/data/site.js` — especially **couple** and **cover-up** before/after (currently thin).

## Monthly check (Search Console + GA4)

- Queries: which keywords bring impressions but low clicks? Improve that page's title/description.
- Pages: which area/style page gets traffic? Add more photos/reviews there.
- GA4 `generate_lead` by page: double down on pages that produce WhatsApps and calls.

## Optional paid boost

Google Ads → *Local campaign* or Search campaign on "tattoo studio near me / Indirapuram / Noida", sending traffic to the matching style or area page. Set `VITE_GADS_ID` + `VITE_GADS_LEAD_LABEL` so WhatsApp/call clicks count as conversions.
