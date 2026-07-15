import { SectionHeading } from './SectionHeading.jsx'
import { Reveal } from './Reveal.jsx'
import { processSteps } from '../data/content.js'

export function ProcessSection() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeading eyebrow="How It Works" title="Service and maintenance process" />
        <div className="process-list">
          {processSteps.map((step, index) => (
            <Reveal key={step.step} delay={index * 0.04} className="process-row">
              <span className="process-row__step">{step.step}</span>
              <div>
                <h3>{step.label}</h3>
                <p>{step.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
