import { Seo } from '../components/Seo.jsx'
import { SectionHeading } from '../components/SectionHeading.jsx'
import { TrustRail } from '../components/TrustRail.jsx'
import { CtaSection } from '../components/CtaSection.jsx'
import { ProjectImage } from '../components/ProjectImage.jsx'
import { Reveal } from '../components/Reveal.jsx'
import { business } from '../data/business.js'
import { images } from '../data/images.js'
import { seo } from '../data/content.js'

export function AboutPage() {
  return (
    <>
      <Seo title={seo.about.title} description={seo.about.description} />

      <section className="section" style={{ paddingTop: 'var(--space-16)' }}>
        <div className="container">
          <SectionHeading level={1} eyebrow="About HoxAir" title="Owner-operated, field-first" />

          <div className="about-layout">
            <Reveal className="about-copy">
              <p>
                HoxAir Heating &amp; Cooling is owned and operated by {business.owner}, who has spent{' '}
                {business.experienceYears} years working in the HVAC industry.
              </p>
              <p>
                The business is based in {business.addressLine} and provides {business.serviceArea} service to
                homes, businesses, and manufactured home communities.
              </p>
              <p>
                HoxAir is a {business.bbb.status} with an {business.bbb.rating} rating. Licensing is listed as ROC{' '}
                {business.license.roc}, {business.license.class} ({business.license.className}).
                {' '}
                {/* VERIFY_AZ_ROC_BEFORE_OUTREACH */}
              </p>
            </Reveal>

            <Reveal delay={0.05}>
              <ProjectImage image={images.rooftopUnit} tag={images.rooftopUnit.caption} />
            </Reveal>
          </div>

          <div style={{ marginTop: 'var(--space-16)' }}>
            <TrustRail />
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
