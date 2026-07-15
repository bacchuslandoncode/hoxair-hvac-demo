import { Link } from 'react-router-dom'
import { images } from '../data/images.js'
import { business } from '../data/business.js'

export function Logo() {
  return (
    <Link to="/" className="logo" aria-label={`${business.shortName} home`}>
      <span className="logo__mark">
        <img src={images.logo.src} alt="" width={40} height={40} />
      </span>
      <span className="logo__text">
        <span className="logo__name">{business.shortName}</span>
        <span className="logo__sub">Heating &amp; Cooling</span>
      </span>
    </Link>
  )
}
