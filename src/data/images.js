// Registry of supplied HoxAir photography. Only these files may be used as
// real-photo content. Do not invent additional images. Captions describe only
// what is visibly confirmable in each photo.

export const images = {
  logo: {
    src: '/images/hoxair/hox-air-cooling-logo.jpg',
    width: 2048,
    height: 1170,
    alt: 'HoxAir Heating & Cooling logo',
  },
  rooftopUnit: {
    src: '/images/hoxair/hoxair-hvac.jpg',
    width: 1536,
    height: 804,
    alt: 'Packaged rooftop HVAC unit installed on a residential Phoenix-area roof',
    caption: 'Rooftop HVAC installation',
    category: 'Residential HVAC',
  },
  technicianAtWork: {
    src: '/images/hoxair/hoxair-technician.jpg',
    width: 791,
    height: 810,
    alt: 'Technician servicing a rooftop condensing unit control panel',
    caption: 'Commercial cooling equipment',
    category: 'Commercial HVAC',
  },
  atticInstall: {
    src: '/images/hoxair/hvac-attic.jpg',
    width: 2048,
    height: 946,
    alt: 'Air handler and ductwork installed in a residential attic space',
    caption: 'Ductwork installation',
    category: 'Ductwork',
  },
  atticDetail: {
    src: '/images/hoxair/hvac-hoxiar-pic.jpg',
    width: 1084,
    height: 974,
    alt: 'Close detail of attic HVAC equipment and condensate line routing',
    caption: 'Equipment installation in progress',
    category: 'Equipment Installation',
  },
}

// Generic stock photography (Pexels) used as illustrative texture across the
// site. Never captioned as an actual HoxAir project; see
// docs/IMAGE-INVENTORY.md for the full selection rationale.
export const stockImages = {
  miniSplit: {
    src: '/images/hoxair/pexels-artbovich-6316066 - Copy.jpg',
    width: 4837,
    height: 6825,
    alt: 'Ductless mini-split wall unit installed in a bedroom',
    caption: 'Ductless mini-split system',
    category: 'Mini-Splits',
  },
  rooftopMono: {
    src: '/images/hoxair/pexels-crab-lens-179881567-16145690.jpg',
    width: 3211,
    height: 4070,
    alt: 'Black-and-white photo of rooftop HVAC and ductwork equipment',
    caption: 'Rooftop equipment',
    category: 'Rooftop Equipment',
  },
  heatingGauge: {
    src: '/images/hoxair/pexels-pavel-danilyuk-7937300.jpg',
    width: 6016,
    height: 4016,
    alt: 'Heating system manifold with pump and temperature gauge',
    caption: 'Heating system equipment',
    category: 'Heating Equipment',
  },
}

// Photography used in the Projects gallery, in display order.
export const projectPhotos = [
  images.rooftopUnit,
  images.technicianAtWork,
  images.atticInstall,
  images.atticDetail,
  stockImages.miniSplit,
  stockImages.rooftopMono,
  stockImages.heatingGauge,
]
