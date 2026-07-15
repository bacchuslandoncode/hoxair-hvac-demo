import { Link } from 'react-router-dom'
import { Facebook, Instagram } from 'lucide-react'
import { Logo } from './Logo.jsx'
import { navLinks, business } from '../data/business.js'

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <Logo />
            <p style={{ marginTop: '1rem', color: 'var(--steel)', maxWidth: '38ch' }}>
              {business.customerTypes.join(', ')} HVAC service across the {business.serviceArea} area.
            </p>
          </div>
          <div>
            <div className="footer__heading">Navigate</div>
            {navLinks.map((link) => (
              <Link key={link.to} to={link.to} className="footer__link">
                {link.label}
              </Link>
            ))}
          </div>
          <div>
            <div className="footer__heading">Contact</div>
            <a href={business.phoneHref} className="footer__link">{business.phone}</a>
            <a href={business.emailHref} className="footer__link">{business.email}</a>
            <a href={business.facebook} className="footer__link" target="_blank" rel="noreferrer">
              <Facebook size={16} aria-hidden="true" style={{ marginRight: '8px' }} />
              Facebook
            </a>
            <a href={business.instagram} className="footer__link" target="_blank" rel="noreferrer">
              <Instagram size={16} aria-hidden="true" style={{ marginRight: '8px' }} />
              Instagram
            </a>
            <span className="footer__link" style={{ color: 'var(--steel)' }}>
              {business.addressLine}
            </span>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            {business.name} &middot; ROC {business.license.roc} &middot; {business.license.class} {/* VERIFY_AZ_ROC_BEFORE_OUTREACH */}
          </span>
          <span className="footer__disclaimer">
            Independent website concept. Not the official HoxAir website.
          </span>
        </div>
      </div>
    </footer>
  )
}
