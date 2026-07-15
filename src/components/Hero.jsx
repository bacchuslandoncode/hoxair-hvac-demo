import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Phone, MessageSquare, ArrowRight } from 'lucide-react'
import { Button } from './Button.jsx'
import { business } from '../data/business.js'
import { images } from '../data/images.js'
import { heroContent } from '../data/content.js'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js'

export function Hero() {
  const reduced = usePrefersReducedMotion()
  const initial = reduced ? false : { opacity: 0, y: 18 }
  const animate = reduced ? undefined : { opacity: 1, y: 0 }

  return (
    <section className="hero hero--logo">
      <img
        src={images.logo.src}
        alt={images.logo.alt}
        width={images.logo.width}
        height={images.logo.height}
        className="hero__bg-image"
      />
      <div className="hero__overlay" aria-hidden="true" />
      <div className="hero__contour" aria-hidden="true">
        <svg viewBox="0 0 800 400" preserveAspectRatio="none">
          <path d="M0,320 Q200,260 400,300 T800,280" />
          <path d="M0,360 Q220,310 420,340 T800,330" />
        </svg>
      </div>

      <div className="container hero__content">
        <motion.div
          className="hero__copy"
          initial={initial}
          animate={animate}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <span className="motif-label motif-label--accent">{heroContent.eyebrow}</span>
          <h1 className="hero__headline">{heroContent.headline}</h1>
          <p className="hero__sub">{heroContent.supporting}</p>

          <div className="hero__actions">
            <Button href={business.phoneHref} variant="primary">
              <Phone size={18} aria-hidden="true" />
              {heroContent.primaryAction}
            </Button>
            <Button href={business.smsHref} variant="secondary">
              <MessageSquare size={18} aria-hidden="true" />
              {heroContent.secondaryAction}
            </Button>
          </div>

          <Link to="/services" className="hero__explore">
            {heroContent.tertiaryAction}
            <ArrowRight size={16} aria-hidden="true" />
          </Link>

          <a href={business.phoneHref} className="hero__phone">
            {business.phone}
          </a>
        </motion.div>
      </div>
    </section>
  )
}
