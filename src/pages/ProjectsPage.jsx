import { Seo } from '../components/Seo.jsx'
import { SectionHeading } from '../components/SectionHeading.jsx'
import { CtaSection } from '../components/CtaSection.jsx'
import { ProjectGallery } from '../components/ProjectGallery.jsx'
import { projectPhotos } from '../data/images.js'
import { seo } from '../data/content.js'

export function ProjectsPage() {
  return (
    <>
      <Seo title={seo.projects.title} description={seo.projects.description} />

      <section className="section" style={{ paddingTop: 'var(--space-16)' }}>
        <div className="container">
          <SectionHeading
            level={1}
            eyebrow="Field Work"
            title="Recent installs and service calls"
            description="Photography from HoxAir jobsites. Project addresses and customer names are withheld. Select a photo to view it larger."
          />
          <div style={{ marginTop: 'var(--space-12)' }}>
            <ProjectGallery photos={projectPhotos} variant="grid" />
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
