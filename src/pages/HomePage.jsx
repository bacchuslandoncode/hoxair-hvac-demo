import { Seo } from '../components/Seo.jsx'
import { Hero } from '../components/Hero.jsx'
import { SectionHeading } from '../components/SectionHeading.jsx'
import { ServicesOverview } from '../components/ServicesOverview.jsx'
import { TrustRail } from '../components/TrustRail.jsx'
import { ArizonaSection } from '../components/ArizonaSection.jsx'
import { OwnerSection } from '../components/OwnerSection.jsx'
import { PropertyTypesSection } from '../components/PropertyTypesSection.jsx'
import { ValleywideSection } from '../components/ValleywideSection.jsx'
import { CommercialCapability } from '../components/CommercialCapability.jsx'
import { ProcessSection } from '../components/ProcessSection.jsx'
import { FaqSection } from '../components/FaqSection.jsx'
import { CtaSection } from '../components/CtaSection.jsx'
import { ProjectGallery } from '../components/ProjectGallery.jsx'
import { Reveal } from '../components/Reveal.jsx'
import { images } from '../data/images.js'
import { seo } from '../data/content.js'

export function HomePage() {
  return (
    <>
      <Seo title={seo.home.title} description={seo.home.description} includeStructuredData />

      <Hero />

      <section className="section" style={{ paddingTop: 'var(--space-16)' }}>
        <div className="container">
          <TrustRail />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="What We Service"
            title="Heating and cooling systems, built for the Valley"
            description="From rooftop package units to manufactured home systems, HoxAir services the equipment Arizona properties actually run."
          />
          <ServicesOverview />
        </div>
      </section>

      <PropertyTypesSection />

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Field Work" title="Recent installation and service photography" />
          <Reveal className="project-mosaic-wrap">
            <ProjectGallery photos={[images.technicianAtWork, images.atticInstall]} variant="duo" />
          </Reveal>
        </div>
      </section>

      <CommercialCapability />

      <section className="section">
        <div className="container">
          <OwnerSection />
        </div>
      </section>

      <ArizonaSection />
      <ProcessSection />
      <ValleywideSection />
      <FaqSection />
      <CtaSection />
    </>
  )
}
