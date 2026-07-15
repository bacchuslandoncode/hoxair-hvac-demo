import { Phone } from 'lucide-react'
import { Reveal } from './Reveal.jsx'
import { Button } from './Button.jsx'
import { serviceGroups } from '../data/services.js'
import { images, stockImages } from '../data/images.js'

const heating = serviceGroups.find((item) => item.id === 'heating')
const airflow = serviceGroups.find((item) => item.id === 'airflow')

export function HeatingAirflowSection() {
  return (
    <section id="heating" className="section section--bone">
      <div className="container">
        <div className="service-split">
          <Reveal className="service-split__media">
            <img
              src={stockImages.heatingGauge.src}
              alt={stockImages.heatingGauge.alt}
              width={stockImages.heatingGauge.width}
              height={stockImages.heatingGauge.height}
              loading="lazy"
            />
            <span className="service-split__caption">{stockImages.heatingGauge.caption}</span>
          </Reveal>

          <div className="service-split__body">
            <Reveal>
              <span className="motif-label motif-label--accent">02 &middot; Heating</span>
              <h2 className="service-split__title">Heating service for cooler months</h2>
              <p className="service-split__intro">{heating.covers}</p>
            </Reveal>
            <div className="service-split__list">
              {heating.services.map((service, index) => (
                <Reveal key={service.id} delay={index * 0.04} className="service-split__row">
                  <h3>{service.label}</h3>
                  <p>{service.summary}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        <div id="airflow" className="service-split service-split--reverse">
          <div className="service-split__body">
            <Reveal>
              <span className="motif-label motif-label--accent">03 &middot; Airflow &amp; Ductwork</span>
              <h2 className="service-split__title">Airflow and ductwork</h2>
              <p className="service-split__intro">{airflow.covers}</p>
            </Reveal>
            <div className="service-split__list">
              {airflow.services.map((service, index) => (
                <Reveal key={service.id} delay={index * 0.04} className="service-split__row">
                  <h3>{service.label}</h3>
                  <p>{service.summary}</p>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.1}>
              <Button as="link" to="/contact" variant="secondary" className="service-split__cta">
                <Phone size={16} aria-hidden="true" />
                Ask about heating or airflow
              </Button>
            </Reveal>
          </div>

          <Reveal className="service-split__media">
            <img
              src={images.atticInstall.src}
              alt={images.atticInstall.alt}
              width={images.atticInstall.width}
              height={images.atticInstall.height}
              loading="lazy"
            />
            <span className="service-split__caption">{images.atticInstall.caption}</span>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
