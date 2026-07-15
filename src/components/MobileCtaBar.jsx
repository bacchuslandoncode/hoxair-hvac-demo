import { Phone, MessageSquare } from 'lucide-react'
import { business } from '../data/business.js'

export function MobileCtaBar() {
  return (
    <div className="mobile-cta-bar">
      <a href={business.phoneHref} className="mobile-cta-bar__btn mobile-cta-bar__btn--call">
        <Phone size={16} aria-hidden="true" />
        Call
      </a>
      <a href={business.smsHref} className="mobile-cta-bar__btn mobile-cta-bar__btn--text">
        <MessageSquare size={16} aria-hidden="true" />
        Text
      </a>
    </div>
  )
}
