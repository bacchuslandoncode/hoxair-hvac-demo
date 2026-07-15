import { business } from '../data/business.js'

// Company age (foundedYear) and the owner's HVAC industry experience
// (experienceYears) are kept as clearly separate facts here on purpose.
const items = [
  { value: business.bbb.rating, label: business.bbb.status },
  { value: 'Owner-Operated', label: business.owner },
  { value: business.foundedYear, label: 'Company Established' },
  { value: business.experienceYears, label: "Years of Owner's HVAC Experience" },
  { value: 'Res. + Comm.', label: 'Property Types Served' },
  { value: business.serviceArea, label: 'Service Area' },
]

export function TrustRail() {
  return (
    <div className="trust-rail">
      {items.map((item) => (
        <div className="trust-rail__item" key={item.label}>
          <span className="trust-rail__value">{item.value}</span>
          <span className="trust-rail__label">{item.label}</span>
        </div>
      ))}
    </div>
  )
}
