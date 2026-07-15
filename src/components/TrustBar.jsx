import { Phone, Mail, ShieldCheck } from 'lucide-react'
import { business } from '../data/business.js'

export function TrustBar() {
  return (
    <div className="trust-bar">
      <div className="container trust-bar__row">
        <span className="motif-label">
          {business.serviceArea} &middot; {business.experienceYears} yrs experience
        </span>
        <div className="trust-bar__links">
          <a href={business.phoneHref}>
            <Phone size={14} aria-hidden="true" />
            {business.phone}
          </a>
          <a href={business.emailHref}>
            <Mail size={14} aria-hidden="true" />
            <span className="sr-only">Email</span>
            {business.email}
          </a>
          <span>
            <ShieldCheck size={14} aria-hidden="true" style={{ display: 'inline', verticalAlign: '-2px', marginRight: '4px' }} />
            {business.bbb.status}
          </span>
        </div>
      </div>
    </div>
  )
}
