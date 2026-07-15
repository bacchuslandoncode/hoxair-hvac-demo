import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { serviceGroups } from '../data/services.js'
import { Reveal } from './Reveal.jsx'

const homepageServices = serviceGroups
  .filter((group) => group.id !== 'property-types')
  .flatMap((group) => group.services)

const featuredIds = ['ac-install', 'commercial-service']

export function ServicesOverview() {
  const featured = homepageServices.filter((service) => featuredIds.includes(service.id))
  const rest = homepageServices.filter((service) => !featuredIds.includes(service.id))

  return (
    <div className="services-overview">
      <div className="services-overview__featured">
        {featured.map((service, index) => (
          <Reveal key={service.id} delay={index * 0.05} className="service-feature service-feature--text">
            <span className="service-feature__index">{String(index + 1).padStart(2, '0')}</span>
            <div className="service-feature__body">
              <h3>{service.label}</h3>
              <p>{service.summary}</p>
              <Link to="/services" className="service-feature__link">
                View services <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="service-rows">
        {rest.map((service, index) => (
          <Reveal key={service.id} delay={index * 0.03} as="div" className="service-row">
            <span className="motif-label">{String(index + 1).padStart(2, '0')}</span>
            <h4>{service.label}</h4>
            <p>{service.summary}</p>
          </Reveal>
        ))}
      </div>
    </div>
  )
}
