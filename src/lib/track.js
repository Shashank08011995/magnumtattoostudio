// Lead tracking: counts calls, WhatsApp chats, direction requests and Instagram clicks
// as Google Analytics 4 events (and optional Google Ads conversions).
//
// Set these in Vercel → Project → Settings → Environment Variables (or a local .env):
//   VITE_GA_ID=G-XXXXXXXXXX
//   VITE_GADS_ID=AW-XXXXXXXXX            (optional)
//   VITE_GADS_LEAD_LABEL=abcDEF123       (optional, conversion label for leads)
// With no ID set, nothing loads and no data is collected.

const GA_ID = import.meta.env.VITE_GA_ID
const ADS_ID = import.meta.env.VITE_GADS_ID
const ADS_LABEL = import.meta.env.VITE_GADS_LEAD_LABEL

function gtag() {
  window.dataLayer.push(arguments)
}

function classify(href) {
  if (href.startsWith('tel:')) return 'phone_call'
  if (href.includes('wa.me') || href.includes('whatsapp')) return 'whatsapp'
  if (href.includes('google.com/maps')) return 'directions'
  if (href.includes('instagram.com')) return 'instagram'
  if (href.startsWith('mailto:')) return 'email'
  return null
}

export function track(name, params = {}) {
  if (!window.gtag) return
  window.gtag('event', name, params)
}

export function initTracking() {
  if (!GA_ID || typeof window === 'undefined') return

  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
  document.head.appendChild(s)
  window.dataLayer = window.dataLayer || []
  window.gtag = gtag
  gtag('js', new Date())
  gtag('config', GA_ID)
  if (ADS_ID) gtag('config', ADS_ID)

  // One listener for every contact link on the site.
  document.addEventListener(
    'click',
    (e) => {
      const a = e.target.closest?.('a[href]')
      if (!a) return
      const method = classify(a.getAttribute('href'))
      if (!method) return
      const isLead = method === 'phone_call' || method === 'whatsapp'
      track(isLead ? 'generate_lead' : 'contact_click', { method, page_path: location.pathname })
      if (isLead && ADS_ID && ADS_LABEL) gtag('event', 'conversion', { send_to: `${ADS_ID}/${ADS_LABEL}` })
    },
    { capture: true },
  )

  // Page views on client-side navigation.
  let last = location.pathname
  const observer = () => {
    if (location.pathname !== last) {
      last = location.pathname
      gtag('event', 'page_view', { page_path: last, page_title: document.title })
    }
  }
  window.addEventListener('popstate', observer)
  const push = history.pushState
  history.pushState = function (...args) {
    push.apply(this, args)
    setTimeout(observer, 0)
  }
}
