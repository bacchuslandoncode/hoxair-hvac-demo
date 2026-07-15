import { SectionHeading } from './SectionHeading.jsx'
import { Reveal } from './Reveal.jsx'
import { arizonaPoints } from '../data/content.js'

export function ArizonaSection() {
  return (
    <section className="section section--frost">
      <div className="container">
        <SectionHeading
          eyebrow="Built for Arizona Systems"
          title="What Valley heat asks of a system"
          description="A few factors that shape how HVAC equipment is chosen, installed, and maintained in this climate."
        />
        <div className="arizona-grid">
          {arizonaPoints.map((point, index) => (
            <Reveal key={point.label} delay={index * 0.05} className="arizona-item">
              <span className="motif-label">{String(index + 1).padStart(2, '0')}</span>
              <h3>{point.label}</h3>
              <p>{point.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
