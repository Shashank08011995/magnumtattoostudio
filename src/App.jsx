import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Services from './pages/Services.jsx'
import TattooStyles from './pages/TattooStyles.jsx'
import TattooStyle from './pages/TattooStyle.jsx'
import Gallery from './pages/Gallery.jsx'
import Artists from './pages/Artists.jsx'
import Piercing from './pages/Piercing.jsx'
import Pricing from './pages/Pricing.jsx'
import Offers from './pages/Offers.jsx'
import Guarantee from './pages/Guarantee.jsx'
import Academy from './pages/Academy.jsx'
import Reviews from './pages/Reviews.jsx'
import Aftercare from './pages/Aftercare.jsx'
import Faq from './pages/Faq.jsx'
import Journal from './pages/Journal.jsx'
import Post from './pages/Post.jsx'
import Contact from './pages/Contact.jsx'
import Consultation from './pages/Consultation.jsx'
import Legal from './pages/Legal.jsx'
import NotFound from './pages/NotFound.jsx'
import Area from './pages/Area.jsx'
import { areas, areaPath } from './data/areas.js'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="services" element={<Services />} />
        <Route path="tattoos" element={<TattooStyles />} />
        <Route path="tattoos/:slug" element={<TattooStyle />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="artists" element={<Artists />} />
        <Route path="piercing" element={<Piercing />} />
        <Route path="pricing" element={<Pricing />} />
        <Route path="offers" element={<Offers />} />
        <Route path="lifetime-guarantee" element={<Guarantee />} />
        <Route path="academy" element={<Academy />} />
        <Route path="reviews" element={<Reviews />} />
        <Route path="aftercare" element={<Aftercare />} />
        <Route path="faq" element={<Faq />} />
        <Route path="journal" element={<Journal />} />
        <Route path="journal/:slug" element={<Post />} />
        <Route path="contact" element={<Contact />} />
        <Route path="consultation" element={<Consultation />} />
        <Route path="privacy-policy" element={<Legal doc="privacy" />} />
        <Route path="terms" element={<Legal doc="terms" />} />
        {areas.map((a) => (
          <Route key={a.slug} path={areaPath(a).slice(1)} element={<Area slug={a.slug} />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
