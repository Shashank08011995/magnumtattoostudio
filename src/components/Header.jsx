import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { studio } from '../data/site.js'

const primary = [
  { to: '/tattoos', label: 'Tattoos' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/artists', label: 'Artists' },
  { to: '/piercing', label: 'Piercing' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/academy', label: 'Academy' },
]

const more = [
  { to: '/consultation', label: 'Free consultation' },
  { to: '/about', label: 'About the studio' },
  { to: '/services', label: 'All services' },
  { to: '/offers', label: 'Offers' },
  { to: '/lifetime-guarantee', label: 'Lifetime guarantee' },
  { to: '/reviews', label: 'Reviews' },
  { to: '/aftercare', label: 'Aftercare' },
  { to: '/faq', label: 'FAQ' },
  { to: '/journal', label: 'Journal' },
]

/** Live open/closed line in studio time (IST). Runs only in the browser. */
function openStatus(now = new Date()) {
  const ist = new Date(now.getTime() + (now.getTimezoneOffset() + 330) * 60000)
  const day = ist.getDay()
  const mins = ist.getHours() * 60 + ist.getMinutes()
  const weekend = day === 0 || day === 6
  const close = weekend ? 22 * 60 + 30 : 21 * 60 + 30
  if (mins >= 630 && mins < close) return { open: true, text: `Open now · till ${weekend ? '10:30' : '9:30'} PM` }
  return { open: false, text: mins < 630 ? 'Closed · opens 10:30 AM today' : 'Closed · opens 10:30 AM tomorrow' }
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [status, setStatus] = useState(null)
  const { pathname } = useLocation()
  const moreRef = useRef(null)

  useEffect(() => {
    setOpen(false)
    setMoreOpen(false)
  }, [pathname])

  useEffect(() => {
    const tick = () => setStatus(openStatus())
    tick()
    const id = setInterval(tick, 60000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  useEffect(() => {
    if (!moreOpen) return
    const close = (e) => {
      if (e.type === 'keydown' ? e.key === 'Escape' : !moreRef.current?.contains(e.target)) setMoreOpen(false)
    }
    document.addEventListener('mousedown', close)
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('mousedown', close)
      document.removeEventListener('keydown', close)
    }
  }, [moreOpen])

  const moreActive = more.some((m) => pathname.startsWith(m.to))
  const mobileItems = [{ to: '/', label: 'Home' }, ...primary, ...more, { to: '/contact', label: 'Book & Contact' }]

  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <a href={studio.reviewsUrl} target="_blank" rel="noreferrer">
            <span className="topbar-stars">★★★★★</span> 4.9<span className="hide-sm"> · 326+ Google reviews</span><span className="show-sm"> on Google</span>
          </a>
          <a href={studio.mapsUrl} target="_blank" rel="noreferrer" className="hide-sm">
            FF06 Express Garden Market · Indirapuram
          </a>
          <span className="hide-sm">
            <span className={`dot ${status && !status.open ? 'is-closed' : ''}`} aria-hidden="true" />
            {status ? status.text : 'Open daily from 10:30 AM'}
          </span>
          <a href={`tel:${studio.phones[0].tel}`}>{studio.phones[0].label}</a>
        </div>
      </div>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
        <div className="container header-inner">
          <Link to="/" className="brand" aria-label="Magnum Tattoo — home">
            <img src="/images/logo-mark-black.png" alt="" className="brand-mark" />
            <span className="brand-text">
              <span className="brand-name">Magnum Tattoo</span>
              <span className="brand-sub">Studio & Piercings</span>
            </span>
          </Link>

          <nav className="main-nav" aria-label="Main">
            {primary.map((n) => (
              <NavLink key={n.to} to={n.to} className="nav-link">
                {n.label}
              </NavLink>
            ))}
            <div className="nav-more" ref={moreRef}>
              <button
                className={`nav-link nav-more-btn ${moreActive ? 'active' : ''}`}
                aria-expanded={moreOpen}
                aria-haspopup="true"
                onClick={() => setMoreOpen((o) => !o)}
              >
                More <span aria-hidden="true">▾</span>
              </button>
              {moreOpen && (
                <div className="nav-dropdown" role="menu">
                  {more.map((m) => (
                    <NavLink key={m.to} to={m.to} role="menuitem">
                      {m.label}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>
          </nav>

          <Link to="/contact" className="btn btn-primary btn-sm header-cta">
            Book now
          </Link>

          <button
            className="menu-toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <div className={`mobile-nav ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <nav>
          {mobileItems.map((n, i) => (
            <NavLink key={n.to} to={n.to} end={n.to === '/'} style={{ '--i': i }}>
              <span className="mono">{String(i + 1).padStart(2, '0')}</span>
              {n.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </>
  )
}
