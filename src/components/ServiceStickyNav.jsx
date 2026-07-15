import { useEffect, useRef, useState } from 'react'
import { serviceNavItems } from '../data/serviceNav.js'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js'

export function ServiceStickyNav() {
  const [active, setActive] = useState(serviceNavItems[0].id)
  const reduced = usePrefersReducedMotion()
  const navRef = useRef(null)

  useEffect(() => {
    const sections = serviceNavItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean)

    if (sections.length === 0) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: [0, 0.25, 0.5, 0.75, 1] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  function handleClick(id) {
    return (event) => {
      event.preventDefault()
      const target = document.getElementById(id)
      if (!target) return
      target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
      setActive(id)
    }
  }

  return (
    <nav className="service-nav" aria-label="Service categories" ref={navRef}>
      <div className="container service-nav__inner">
        <ul className="service-nav__list">
          {serviceNavItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`service-nav__link${active === item.id ? ' is-active' : ''}`}
                aria-current={active === item.id ? 'true' : undefined}
                onClick={handleClick(item.id)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
