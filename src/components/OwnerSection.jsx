import { images } from '../data/images.js'
import { business } from '../data/business.js'
import { SectionHeading } from './SectionHeading.jsx'
import { ProjectImage } from './ProjectImage.jsx'
import { Reveal } from './Reveal.jsx'

// No confirmed photo of Jason Hoxie is available in the supplied image set,
// so this section pairs the ownership copy with project photography instead
// of presenting an unconfirmed person as the owner.
export function OwnerSection() {
  return (
    <div className="owner-section">
      <Reveal>
        <ProjectImage image={images.atticDetail} tag={images.atticDetail.caption} />
      </Reveal>
      <Reveal delay={0.05}>
        <SectionHeading
          eyebrow="Owner-Operated"
          title={`Led by ${business.owner}`}
          description={`${business.experienceYears} years in the HVAC industry, working directly with homeowners, businesses, and manufactured home communities across the ${business.serviceArea} area.`}
        />
      </Reveal>
    </div>
  )
}
