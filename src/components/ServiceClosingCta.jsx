import { Phone, MessageSquare, Mail } from 'lucide-react'
import { Reveal } from './Reveal.jsx'
import { Button } from './Button.jsx'
import { business } from '../data/business.js'

export function ServiceClosingCta() {
  return (
    <section className="section closing-cta">
      <div className="container">
        <Reveal>
          <span className="motif-label motif-label--accent">{business.serviceArea} &middot; Owner-Operated</span>
          <h2 className="closing-cta__title">Talk to HoxAir about your property</h2>
          <p className="closing-cta__sub">
            {business.owner} services homes, businesses, and manufactured homes across the Valley directly, without
            layers of office staff in between.
          </p>
        </Reveal>
        <Reveal delay={0.06} className="closing-cta__actions">
          <Button href={business.phoneHref} variant="primary">
            <Phone size={18} aria-hidden="true" />
            Call {business.phone}
          </Button>
          <Button href={business.smsHref} variant="secondary">
            <MessageSquare size={18} aria-hidden="true" />
            Text {business.phone}
          </Button>
          <Button href={business.emailHref} variant="secondary">
            <Mail size={18} aria-hidden="true" />
            {business.email}
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
