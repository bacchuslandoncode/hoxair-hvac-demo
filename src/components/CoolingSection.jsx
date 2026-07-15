import { Phone } from 'lucide-react'
import { Reveal } from './Reveal.jsx'
import { Button } from './Button.jsx'
import { serviceGroups } from '../data/services.js'
import { images } from '../data/images.js'

const group = serviceGroups.find((item) => item.id === 'cooling')

export function CoolingSection() {
  return (
    <section id="cooling" className="section service-feature-block">
      <div className="container service-feature-block__grid">
        <Reveal className="service-feature-block__media">
          <img
            src={images.atticDetail.src}
            alt={images.atticDetail.alt}
            width={images.atticDetail.width}
            height={images.atticDetail.height}
            loading="lazy"
          />
        </Reveal>

        <div className="service-feature-block__body">
          <Reveal>
            <span className="motif-label motif-label--accent">01 &middot; Cooling</span>
            <h2 className="service-feature-block__title">Cooling service, start to finish</h2>
            <p className="service-feature-block__intro">{group.covers}</p>
          </Reveal>

          <div className="service-feature-block__list">
            {group.services.map((service, index) => (
              <Reveal key={service.id} delay={index * 0.04} className="service-feature-block__row">
                <span className="service-feature-block__index">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{service.label}</h3>
                  <p>{service.summary}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <Button as="link" to="/contact" variant="secondary" className="service-feature-block__cta">
              <Phone size={16} aria-hidden="true" />
              Ask about cooling service
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
