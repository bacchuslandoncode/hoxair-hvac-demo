import { Seo } from '../components/Seo.jsx'
import { SectionHeading } from '../components/SectionHeading.jsx'
import { TrustRail } from '../components/TrustRail.jsx'
import { CtaSection } from '../components/CtaSection.jsx'
import { ProjectImage } from '../components/ProjectImage.jsx'
import { Reveal } from '../components/Reveal.jsx'
import { business } from '../data/business.js'
import { images, stockImages } from '../data/images.js'
import { seo } from '../data/content.js'

const equipmentStrip = [stockImages.rooftopMono, stockImages.heatingGauge]

export function AboutPage() {
  return (
    <>
      <Seo title={seo.about.title} description={seo.about.description} />

      <section className="section" style={{ paddingTop: 'var(--space-16)' }}>
        <div className="container">
          <SectionHeading level={1} eyebrow="About HoxAir" title="Owner-operated, field-first" />

          <Reveal className="about-copy about-copy--full">
            <p>
              HoxAir Heating &amp; Cooling, LLC is owned and operated by {business.owner} ({business.ownerRole}),
              who brings {business.experienceYears} years of hands-on HVAC industry experience to every job.
            </p>
            <p>
              HoxAir Heating &amp; Cooling, LLC was established on {business.foundedDate}. The company is newer,
              but {business.owner}&rsquo;s HVAC background is not: {business.experienceYears} years in the trade
              came before the business was formed.
            </p>
            <p>
              HoxAir is based in {business.addressLine} and provides {business.serviceArea} service to homes,
              businesses, and manufactured home communities, covering both residential and commercial HVAC
              systems.
            </p>
            <p>
              Working directly with the property owner, without layers of office staff in between, is part of
              what an owner-operated business means in practice.
            </p>
          </Reveal>

          <div className="about-strip">
            {equipmentStrip.map((photo, index) => (
              <Reveal key={photo.src} delay={index * 0.04} className="about-strip__item">
                <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" />
                <span className="about-strip__caption">{photo.caption}</span>
              </Reveal>
            ))}
          </div>

          <div className="about-credentials">
            <Reveal className="about-credentials__body">
              <p>
                HoxAir is a {business.bbb.status} with an {business.bbb.rating} rating, accredited since{' '}
                {business.bbb.accreditedSince}. Licensing is listed as ROC {business.license.roc},{' '}
                {business.license.class} ({business.license.className}).
                {' '}
                {/* VERIFY_AZ_ROC_BEFORE_OUTREACH */}
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <ProjectImage image={images.atticDetail} tag={images.atticDetail.caption} />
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
