import { Link } from 'react-router-dom'
import { studio } from '../data/site.js'
import { tattooStyles } from '../data/styles.js'
import { areas, areaPath } from '../data/areas.js'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <img src="/images/logo-full-white.png" alt="Magnum Tattoo — We ink whatever you think" />
            <p className="muted small" style={{ marginTop: 24, maxWidth: 280 }}>
              Tattoo & piercing studio in Indirapuram, Ghaziabad. Rated 4.9★ by 326+ clients on Google.
            </p>
          </div>

          <div className="footer-col">
            <h4 className="eyebrow">Tattoos</h4>
            {tattooStyles.map((s) => (
              <p key={s.slug}>
                <Link to={`/tattoos/${s.slug}`}>{s.name}</Link>
              </p>
            ))}
          </div>

          <div className="footer-col">
            <h4 className="eyebrow">Studio</h4>
            <p><Link to="/consultation">Free consultation</Link></p>
            <p><Link to="/about">About</Link></p>
            <p><Link to="/artists">Artists</Link></p>
            <p><Link to="/gallery">Gallery</Link></p>
            <p><Link to="/piercing">Piercing</Link></p>
            <p><Link to="/academy">Academy</Link></p>
            <p><Link to="/pricing">Pricing</Link></p>
            <p><Link to="/offers">Offers</Link></p>
            <p><Link to="/lifetime-guarantee">Lifetime guarantee</Link></p>
            <p><Link to="/reviews">Reviews</Link></p>
            <p><Link to="/aftercare">Aftercare</Link></p>
            <p><Link to="/faq">FAQ</Link></p>
            <p><Link to="/journal">Journal</Link></p>
          </div>

          <div className="footer-col">
            <h4 className="eyebrow">Visit</h4>
            <p>
              {studio.address.line1}
              <br />
              {studio.address.line2}
              <br />
              {studio.address.line3}
            </p>
            {studio.hours.map((h) => (
              <p key={h.days}>
                <span className="muted">{h.days}</span>
                <br />
                {h.time}
              </p>
            ))}
            {studio.phones.map((p) => (
              <p key={p.tel}>
                <a href={`tel:${p.tel}`}>{p.label}</a>
              </p>
            ))}
            <p>
              <a href={studio.instagram} target="_blank" rel="noreferrer">
                Instagram {studio.instagramHandle}
              </a>
            </p>
          </div>
        </div>

        <div className="footer-areas">
          <span className="eyebrow">Tattoo studio near you</span>
          <p className="muted small area-links">
            {areas.map((a) => (
              <Link key={a.slug} to={areaPath(a)}>
                {a.name}
              </Link>
            ))}
          </p>
        </div>

        <div className="footer-bottom">
          <nav className="footer-nav">
            <Link to="/contact">Book & contact</Link>
            <Link to="/privacy-policy">Privacy policy</Link>
            <Link to="/terms">Terms & cancellation</Link>
          </nav>
          <p className="muted small">
            © {new Date().getFullYear()} {studio.name}. 18+ only for tattoos.
          </p>
        </div>
      </div>
      <p className="footer-word" aria-hidden="true">
        Magnum<em>.</em>
      </p>
    </footer>
  )
}
