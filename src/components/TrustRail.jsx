import { business } from '../data/business.js'

const items = [
  { value: business.bbb.rating, label: business.bbb.status },
  { value: 'Owner-Operated', label: business.owner },
  { value: business.experienceYears, label: 'Years HVAC experience' },
  { value: business.serviceArea, label: 'Service area' },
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
