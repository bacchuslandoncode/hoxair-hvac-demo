import { Phone } from 'lucide-react'
import { Reveal } from './Reveal.jsx'
import { Button } from './Button.jsx'
import { serviceGroups } from '../data/services.js'
import { images, stockImages } from '../data/images.js'

const group = serviceGroups.find((item) => item.id === 'commercial')

export function CommercialFeature() {
  return (
    <section id="commercial" className="section commercial-dark">
      <div className="container">
        <Reveal>
          <span className="motif-label motif-label--accent">05 &middot; Commercial HVAC</span>
          <h2 className="commercial-dark__title">Rooftop and commercial equipment</h2>
          <p className="commercial-dark__intro">{group.covers}</p>
        </Reveal>

        <div className="commercial-dark__grid">
          <Reveal className="commercial-dark__media commercial-dark__media--primary">
            <img
              src={images.technicianAtWork.src}
              alt={images.technicianAtWork.alt}
              width={images.technicianAtWork.width}
              height={images.technicianAtWork.height}
              loading="lazy"
            />
            <span className="service-split__caption">{images.technicianAtWork.caption}</span>
          </Reveal>

          <Reveal delay={0.05} className="commercial-dark__media">
            <img
              src={stockImages.rooftopMono.src}
              alt={stockImages.rooftopMono.alt}
              width={stockImages.rooftopMono.width}
              height={stockImages.rooftopMono.height}
              loading="lazy"
            />
            <span className="service-split__caption">{stockImages.rooftopMono.caption}</span>
          </Reveal>

          <div className="commercial-dark__list">
            {group.services.map((service, index) => (
              <Reveal key={service.id} delay={0.1 + index * 0.04} className="commercial-dark__row">
                <span className="service-feature-block__index">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{service.label}</h3>
                  <p>{service.summary}</p>
                </div>
              </Reveal>
            ))}
            <Reveal delay={0.2}>
              <Button as="link" to="/contact" variant="secondary" className="commercial-dark__cta">
                <Phone size={16} aria-hidden="true" />
                Ask about commercial service
              </Button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
