import { MapPin } from 'lucide-react'
import { business } from '../data/business.js'
import { Reveal } from './Reveal.jsx'

export function ValleywideSection() {
  return (
    <section className="section valleywide-section">
      <div className="container valleywide-grid">
        <Reveal>
          <span className="motif-label motif-label--accent">Service Area</span>
          <h2 className="valleywide-heading">Valleywide coverage, based in Phoenix</h2>
          <p className="valleywide-text">
            HoxAir is based in {business.addressLine} and services homes, businesses, and manufactured home
            communities across the Valley.
          </p>
          <ul className="valleywide-cities">
            {business.serviceCities.map((city) => (
              <li key={city}>{city}</li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.05} className="valleywide-badge">
          <MapPin size={20} aria-hidden="true" />
          <span>{business.serviceArea}</span>
        </Reveal>
      </div>
    </section>
  )
}
