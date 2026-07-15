import { Button } from './Button.jsx'
import { business } from '../data/business.js'

export function CtaSection() {
  return (
    <section className="cta-section">
      <div className="container">
        <span className="motif-label motif-label--accent">Ready when you are</span>
        <h2 style={{ marginTop: '1rem', fontSize: 'clamp(1.75rem, 4vw, 2.5rem)' }}>
          Talk to HoxAir about your system
        </h2>
        <div className="cta-section__actions">
          <Button as="link" to="/contact" variant="primary">
            Request Service
          </Button>
          <Button href={business.phoneHref} variant="secondary">
            Call {business.phone}
          </Button>
        </div>
      </div>
    </section>
  )
}
