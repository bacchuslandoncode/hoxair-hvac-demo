import { NavLink } from 'react-router-dom'
import { navLinks } from '../data/business.js'

export function MobileNav({ id }) {
  return (
    <div id={id} className="mobile-nav">
      {navLinks.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          end={link.to === '/'}
          className={({ isActive }) => `mobile-nav__link${isActive ? ' is-active' : ''}`}
        >
          {link.label}
        </NavLink>
      ))}
    </div>
  )
}
