import { business } from '../data/business.js'
import { SectionHeading } from './SectionHeading.jsx'
import { Reveal } from './Reveal.jsx'

// No confirmed photo of Jason Hoxie is available in the supplied image set,
// and the equipment photos are already used elsewhere on this page, so this
// section stays an editorial text composition rather than reusing an image.
export function OwnerSection() {
  return (
    <Reveal className="owner-section owner-section--text">
      <SectionHeading
        eyebrow="Owner-Operated"
        title={`Led by ${business.owner}`}
        description={`${business.experienceYears} years in the HVAC industry, working directly with homeowners, businesses, and manufactured home communities across the ${business.serviceArea} area.`}
      />
      <p className="owner-section__note">
        HoxAir Heating & Cooling, LLC was founded in {business.foundedYear}, backed by {business.owner}'s longer
        HVAC industry background. HoxAir is a {business.bbb.status} with an {business.bbb.rating} rating,
        accredited since {business.bbb.accreditedSince}.
      </p>
    </Reveal>
  )
}
