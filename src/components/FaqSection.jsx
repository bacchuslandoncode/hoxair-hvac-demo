import { SectionHeading } from './SectionHeading.jsx'
import { Reveal } from './Reveal.jsx'
import { faqs } from '../data/content.js'

export function FaqSection() {
  return (
    <section className="section section--bone">
      <div className="container">
        <SectionHeading eyebrow="Frequently Asked Questions" title="Questions HoxAir gets asked" />
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <Reveal key={faq.question} delay={index * 0.03} className="faq-item">
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
