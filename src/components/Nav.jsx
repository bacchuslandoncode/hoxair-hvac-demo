import { useState, useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { Logo } from './Logo.jsx'
import { Button } from './Button.jsx'
import { navLinks, business } from '../data/business.js'
import { MobileNav } from './MobileNav.jsx'

export function Nav() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const [lastPath, setLastPath] = useState(location.pathname)

  if (location.pathname !== lastPath) {
    setLastPath(location.pathname)
    if (open) setOpen(false)
  }

  useEffect(() => {
    if (!open) return undefined
    const handleKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [open])

  return (
    <header className="nav">
      <nav className="container nav__row" aria-label="Primary">
        <Logo />
        <div className="nav__links">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) => `nav__link${isActive ? ' is-active' : ''}`}
            >
              {link.label}
            </NavLink>
          ))}
        </div>
        <Button as="link" to="/contact" variant="primary" className="nav__cta">
          Get a Quote
        </Button>
        <button
          type="button"
          className="nav__menu-btn"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>
      {open && <MobileNav id="mobile-nav" phone={business.phone} />}
    </header>
  )
}
