import { Seo } from '../components/Seo.jsx'
import { ServicesHero } from '../components/ServicesHero.jsx'
import { ServiceStickyNav } from '../components/ServiceStickyNav.jsx'
import { CoolingSection } from '../components/CoolingSection.jsx'
import { HeatingAirflowSection } from '../components/HeatingAirflowSection.jsx'
import { MiniSplitFeature } from '../components/MiniSplitFeature.jsx'
import { PropertyMatrix } from '../components/PropertyMatrix.jsx'
import { CommercialFeature } from '../components/CommercialFeature.jsx'
import { ServiceProcess } from '../components/ServiceProcess.jsx'
import { ServiceFaqAccordion } from '../components/ServiceFaqAccordion.jsx'
import { ServiceClosingCta } from '../components/ServiceClosingCta.jsx'
import { seo } from '../data/content.js'

export function ServicesPage() {
  return (
    <>
      <Seo title={seo.services.title} description={seo.services.description} />

      <ServicesHero />
      <ServiceStickyNav />
      <CoolingSection />
      <HeatingAirflowSection />
      <MiniSplitFeature />
      <PropertyMatrix />
      <CommercialFeature />
      <ServiceProcess />
      <ServiceFaqAccordion />
      <ServiceClosingCta />
    </>
  )
}
