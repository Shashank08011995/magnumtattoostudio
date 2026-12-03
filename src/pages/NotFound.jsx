import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'

export default function NotFound() {
  return (
    <section className="notfound">
      <Seo title="Page not found" description="This page doesn’t exist." noindex />
      <div className="container">
        <img src="/images/logo-mark-black.png" alt="" />
        <p className="eyebrow" style={{ justifyContent: 'center' }}>
          404
        </p>
        <h1 className="display-md">
          This page <em>faded.</em>
        </h1>
        <p className="lead" style={{ margin: '20px auto 32px' }}>
          The page you’re looking for doesn’t exist — but your next tattoo could.
        </p>
        <Link to="/" className="btn btn-primary">
          Back to home
        </Link>
      </div>
    </section>
  )
}
