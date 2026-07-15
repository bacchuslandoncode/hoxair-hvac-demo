import { motion } from 'framer-motion'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js'

// Lightweight scroll-in reveal. Skips animation entirely for reduced-motion
// users and keeps the effect quick so it never delays reading content.
export function Reveal({ children, delay = 0, as: Component = 'div', className, ...rest }) {
  const reduced = usePrefersReducedMotion()

  if (reduced) {
    return (
      <Component className={className} {...rest}>
        {children}
      </Component>
    )
  }

  const MotionComponent = motion[Component] ?? motion.div

  return (
    <MotionComponent
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.4, delay, ease: 'easeOut' }}
      {...rest}
    >
      {children}
    </MotionComponent>
  )
}
