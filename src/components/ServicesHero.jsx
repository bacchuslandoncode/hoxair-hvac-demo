import { motion } from 'framer-motion'
import { Phone, MessageSquare } from 'lucide-react'
import { Button } from './Button.jsx'
import { business } from '../data/business.js'
import { images } from '../data/images.js'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js'

export function ServicesHero() {
  const reduced = usePrefersReducedMotion()
  const initial = reduced ? false : { opacity: 0, y: 16 }
  const animate = reduced ? undefined : { opacity: 1, y: 0 }
  const lineInitial = reduced ? false : { pathLength: 0, opacity: 0 }
  const lineAnimate = reduced ? undefined : { pathLength: 1, opacity: 0.5 }

  return (
    <section className="services-hero">
      <div className="container services-hero__grid">
        <motion.div
          className="services-hero__copy"
          initial={initial}
          animate={animate}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          <span className="motif-label motif-label--accent">Service Atlas · Valleywide</span>
          <h1 className="services-hero__headline">HVAC service built around the property.</h1>
          <p className="services-hero__sub">
            Repair, replacement, maintenance, airflow, and installation work for homes, businesses, and manufactured
            homes across the Valley.
          </p>
          <div className="services-hero__actions">
            <Button href={business.phoneHref} variant="primary">
              <Phone size={18} aria-hidden="true" />
              Call HoxAir
            </Button>
            <Button href={business.smsHref} variant="secondary">
              <MessageSquare size={18} aria-hidden="true" />
              Text HoxAir
            </Button>
          </div>
        </motion.div>

        <motion.div
          className="services-hero__media"
          initial={reduced ? false : { opacity: 0, scale: 1.02 }}
          animate={reduced ? undefined : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 }}
        >
          <img
            src={images.rooftopUnit.src}
            alt={images.rooftopUnit.alt}
            width={images.rooftopUnit.width}
            height={images.rooftopUnit.height}
          />
          <svg className="services-hero__blueprint" viewBox="0 0 400 300" aria-hidden="true">
            <motion.path
              d="M10,150 L120,150 L120,60 L390,60"
              initial={lineInitial}
              animate={lineAnimate}
              transition={{ duration: 1.1, ease: 'easeInOut', delay: 0.3 }}
            />
            <motion.path
              d="M10,220 L160,220 L160,270 L390,270"
              initial={lineInitial}
              animate={lineAnimate}
              transition={{ duration: 1.1, ease: 'easeInOut', delay: 0.5 }}
            />
          </svg>
        </motion.div>
      </div>
    </section>
  )
}
