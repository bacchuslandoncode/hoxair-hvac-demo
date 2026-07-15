import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { SectionHeading } from './SectionHeading.jsx'
import { faqs } from '../data/content.js'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js'

export function ServiceFaqAccordion() {
  const [openIndex, setOpenIndex] = useState(0)
  const reduced = usePrefersReducedMotion()

  function toggle(index) {
    setOpenIndex((current) => (current === index ? -1 : index))
  }

  return (
    <section className="section section--bone service-faq">
      <div className="container">
        <SectionHeading eyebrow="FAQ" title="Service questions" />

        <div className="service-faq__list">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index
            const panelId = `service-faq-panel-${index}`
            const buttonId = `service-faq-button-${index}`

            return (
              <div className="service-faq__item" key={faq.question}>
                <h3 className="service-faq__heading">
                  <button
                    type="button"
                    id={buttonId}
                    className="service-faq__trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(index)}
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      size={18}
                      aria-hidden="true"
                      className={`service-faq__chevron${isOpen ? ' is-open' : ''}`}
                    />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="service-faq__panel"
                      initial={reduced ? false : { height: 0, opacity: 0 }}
                      animate={reduced ? undefined : { height: 'auto', opacity: 1 }}
                      exit={reduced ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      <p>{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
