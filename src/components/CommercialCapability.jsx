import { SectionHeading } from './SectionHeading.jsx'
import { ProjectImage } from './ProjectImage.jsx'
import { Button } from './Button.jsx'
import { Reveal } from './Reveal.jsx'
import { images } from '../data/images.js'

export function CommercialCapability() {
  return (
    <section className="section commercial-feature">
      <div className="container commercial-feature__grid">
        <Reveal>
          <SectionHeading
            eyebrow="Commercial Capability"
            title="Rooftop and commercial cooling equipment"
            description="HoxAir services commercial HVAC systems, including rooftop package units and multi-unit properties, alongside residential work."
          />
          <Button as="link" to="/services" variant="secondary" className="commercial-feature__cta">
            View commercial services
          </Button>
        </Reveal>
        <Reveal delay={0.05}>
          <ProjectImage image={images.rooftopUnit} tag={images.rooftopUnit.caption} />
        </Reveal>
      </div>
    </section>
  )
}
