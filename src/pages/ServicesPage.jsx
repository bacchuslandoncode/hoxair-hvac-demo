import { Seo } from '../components/Seo.jsx'
import { SectionHeading } from '../components/SectionHeading.jsx'
import { CtaSection } from '../components/CtaSection.jsx'
import { Reveal } from '../components/Reveal.jsx'
import { serviceGroups } from '../data/services.js'
import { seo } from '../data/content.js'

export function ServicesPage() {
  return (
    <>
      <Seo title={seo.services.title} description={seo.services.description} />

      <section className="section" style={{ paddingTop: 'var(--space-16)' }}>
        <div className="container">
          <SectionHeading
            level={1}
            eyebrow="Services"
            title="HVAC service, grouped by what you need"
            description="Contact HoxAir for a service call, and mention the property type and issue so the visit is scoped correctly."
          />

          {serviceGroups.map((group) => (
            <div className="service-group" key={group.id}>
              <div className="service-group__heading">
                <h2 className="motif-label motif-label--accent">{group.label}</h2>
                <div className="motif-rule" />
              </div>
              <div className="service-group__list">
                {group.services.map((service, index) => (
                  <Reveal key={service.id} delay={index * 0.03} className="service-detail-row">
                    <span className="service-detail-row__index">{String(index + 1).padStart(2, '0')}</span>
                    <div>
                      <h3>{service.label}</h3>
                      <p>{service.summary}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <CtaSection />
    </>
  )
}
