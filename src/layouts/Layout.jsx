import { TrustBar } from '../components/TrustBar.jsx'
import { Nav } from '../components/Nav.jsx'
import { Footer } from '../components/Footer.jsx'
import { MobileCtaBar } from '../components/MobileCtaBar.jsx'
import { RouteTransition } from '../components/RouteTransition.jsx'
import { useScrollRestoration } from '../hooks/useScrollRestoration.js'

export function Layout() {
  useScrollRestoration()

  return (
    <div className="page-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <TrustBar />
      <Nav />
      <main id="main-content">
        <RouteTransition />
      </main>
      <Footer />
      <MobileCtaBar />
    </div>
  )
}
