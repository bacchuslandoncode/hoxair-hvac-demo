import { useEffect } from 'react'
import { business } from '../data/business.js'

function setMeta(name, content, attr = 'name') {
  if (!content) return
  let el = document.head.querySelector(`meta[${attr}="${name}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, name)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setJsonLd(id, data) {
  let el = document.getElementById(id)
  if (!data) {
    if (el) el.remove()
    return
  }
  if (!el) {
    el = document.createElement('script')
    el.id = id
    el.type = 'application/ld+json'
    document.head.appendChild(el)
  }
  el.textContent = JSON.stringify(data)
}

// LocalBusiness structured data built only from confirmed business-data fields.
// No coordinates, hours, prices, or ratings are included since none are supplied.
function buildLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'HVACBusiness',
    name: business.name,
    telephone: business.phone,
    email: business.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: business.city,
      addressRegion: business.state,
      postalCode: business.zip,
      addressCountry: 'US',
    },
    areaServed: business.serviceArea,
    sameAs: [business.facebook],
  }
}

// Per-route SEO metadata. Robots stays noindex,nofollow site-wide for this
// concept build. Pass includeStructuredData on one route (the home page) to
// avoid duplicating the same JSON-LD block across every page.
export function Seo({ title, description, includeStructuredData = false }) {
  useEffect(() => {
    if (title) document.title = title
    setMeta('description', description)
    setMeta('robots', 'noindex, nofollow')
    setMeta('og:title', title, 'property')
    setMeta('og:description', description, 'property')
    setJsonLd('ld-hvac-business', includeStructuredData ? buildLocalBusinessSchema() : null)

    return () => {
      if (includeStructuredData) setJsonLd('ld-hvac-business', null)
    }
  }, [title, description, includeStructuredData])

  return null
}
