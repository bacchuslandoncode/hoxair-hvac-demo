import { Phone, Mail, Facebook, MapPin, MessageSquare } from 'lucide-react'
import { Seo } from '../components/Seo.jsx'
import { SectionHeading } from '../components/SectionHeading.jsx'
import { Button } from '../components/Button.jsx'
import { ContactForm } from '../components/ContactForm.jsx'
import { business } from '../data/business.js'
import { seo } from '../data/content.js'

export function ContactPage() {
  return (
    <>
      <Seo title={seo.contact.title} description={seo.contact.description} />

      <section className="section" style={{ paddingTop: 'var(--space-16)' }}>
        <div className="container contact-layout">
          <div>
            <SectionHeading
              level={1}
              eyebrow="Contact"
              title="Request service or ask a question"
              description="Call or text for the fastest response, or send a service request below."
            />

            <div className="contact-actions">
              <Button href={business.phoneHref} variant="primary">
                <Phone size={18} aria-hidden="true" />
                Call {business.phone}
              </Button>
              <Button href={business.smsHref} variant="secondary">
                <MessageSquare size={18} aria-hidden="true" />
                Text {business.phone}
              </Button>
              <Button href={business.emailHref} variant="secondary">
                <Mail size={18} aria-hidden="true" />
                {business.email}
              </Button>
              <Button href={business.facebook} variant="secondary" target="_blank" rel="noreferrer">
                <Facebook size={18} aria-hidden="true" />
                Facebook
              </Button>
            </div>

            <div className="contact-trust">
              <span>
                <MapPin size={16} aria-hidden="true" />
                {business.addressLine} &middot; {business.serviceArea}
              </span>
              <span>{business.bbb.status}, {business.bbb.rating} rating</span>
              <span>
                ROC {business.license.roc} &middot; {business.license.class} {/* VERIFY_AZ_ROC_BEFORE_OUTREACH */}
              </span>
            </div>
          </div>

          <div className="contact-form-wrap motif-corner">
            <span className="motif-label motif-label--accent">Service Request</span>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  )
}
