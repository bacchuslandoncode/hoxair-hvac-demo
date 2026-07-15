import { motion } from 'framer-motion'
import { SectionHeading } from './SectionHeading.jsx'
import { Reveal } from './Reveal.jsx'
import { processSteps } from '../data/content.js'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js'

export function ServiceProcess() {
  const reduced = usePrefersReducedMotion()
  const lineInitial = reduced ? false : { scaleY: 0 }
  const lineAnimate = reduced ? undefined : { scaleY: 1 }

  return (
    <section className="section service-process">
      <div className="container">
        <SectionHeading eyebrow="How It Works" title="A straightforward service process" />

        <div className="service-process__list">
          <motion.div
            className="service-process__line"
            initial={lineInitial}
            whileInView={lineAnimate}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            aria-hidden="true"
          />
          {processSteps.map((step, index) => (
            <Reveal key={step.step} delay={index * 0.06} className="service-process__row">
              <span className="service-process__marker">{step.step}</span>
              <div>
                <h3>{step.label}</h3>
                <p>{step.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
