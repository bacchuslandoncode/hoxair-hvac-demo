import { Phone } from 'lucide-react'
import { Reveal } from './Reveal.jsx'
import { Button } from './Button.jsx'
import { serviceGroups } from '../data/services.js'
import { stockImages } from '../data/images.js'

const group = serviceGroups.find((item) => item.id === 'mini-split')

export function MiniSplitFeature() {
  return (
    <section id="mini-split" className="section mini-split">
      <div className="container mini-split__grid">
        <Reveal className="mini-split__media">
          <img
            src={stockImages.miniSplit.src}
            alt={stockImages.miniSplit.alt}
            width={stockImages.miniSplit.width}
            height={stockImages.miniSplit.height}
            loading="lazy"
          />
          <span className="service-split__caption">{stockImages.miniSplit.caption}</span>
          <svg className="mini-split__lines" viewBox="0 0 200 200" aria-hidden="true">
            <line x1="0" y1="40" x2="200" y2="40" />
            <line x1="0" y1="160" x2="200" y2="160" />
          </svg>
        </Reveal>

        <div className="mini-split__body">
          <Reveal>
            <span className="motif-label motif-label--accent">04 &middot; Mini-Splits</span>
            <h2 className="mini-split__title">Ductless mini-split systems</h2>
            <p className="mini-split__intro">{group.covers}</p>
            <p className="mini-split__note">{group.commonReasons}</p>
            <p className="mini-split__note">
              A mini-split is one option among several. Whether it fits a property depends on the space, existing
              ductwork, and what the property owner needs.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <Button as="link" to="/contact" variant="primary" className="mini-split__cta">
              <Phone size={16} aria-hidden="true" />
              Ask if a mini-split fits your space
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
