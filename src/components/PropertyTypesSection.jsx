import { SectionHeading } from './SectionHeading.jsx'
import { Reveal } from './Reveal.jsx'
import { propertyTypes } from '../data/content.js'

export function PropertyTypesSection() {
  return (
    <section className="section section--bone">
      <div className="container">
        <SectionHeading
          eyebrow="Who We Service"
          title="Residential, commercial, and manufactured homes"
        />
        <div className="property-grid">
          {propertyTypes.map((type, index) => (
            <Reveal key={type.id} delay={index * 0.05} className="property-card motif-corner">
              <span className="motif-label motif-label--accent">{String(index + 1).padStart(2, '0')}</span>
              <h3>{type.label}</h3>
              <p>{type.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
