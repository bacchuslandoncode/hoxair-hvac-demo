import { motion } from 'framer-motion'
import { Phone } from 'lucide-react'
import { Button } from './Button.jsx'
import { business } from '../data/business.js'
import { images } from '../data/images.js'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js'

export function Hero() {
  const reduced = usePrefersReducedMotion()
  const initial = reduced ? false : { opacity: 0, y: 18 }
  const animate = reduced ? undefined : { opacity: 1, y: 0 }

  return (
    <section className="hero">
      <div className="hero__media">
        <img
          src={images.rooftopUnit.src}
          alt={images.rooftopUnit.alt}
          width={images.rooftopUnit.width}
          height={images.rooftopUnit.height}
        />
        <div className="hero__scrim" />
        <div className="motif-airflow" />
      </div>

      <div className="container hero__content">
        <motion.div initial={initial} animate={animate} transition={{ duration: 0.5, ease: 'easeOut' }}>
          <span className="motif-label motif-label--accent">Owner-Operated HVAC Across the Valley</span>
          <h1 className="hero__headline">Phoenix comfort, handled.</h1>
          <p className="hero__sub">
            Heating, cooling, ductwork, and system service for homes, businesses, and manufactured homes across the
            Valley.
          </p>
          <div className="hero__actions">
            <Button href={business.phoneHref} variant="primary">
              <Phone size={18} aria-hidden="true" />
              Call or Text HoxAir
            </Button>
            <Button as="link" to="/services" variant="secondary">
              Explore Services
            </Button>
          </div>
          <a href={business.phoneHref} className="hero__phone">
            {business.phone}
          </a>
        </motion.div>
      </div>
    </section>
  )
}
