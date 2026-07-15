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
  },
  technicianAtWork: {
    src: '/images/hoxair/hoxair-technician.jpg',
    width: 791,
    height: 810,
    alt: 'Technician servicing a rooftop condensing unit control panel',
    caption: 'Commercial cooling equipment',
  },
  atticInstall: {
    src: '/images/hoxair/hvac-attic.jpg',
    width: 2048,
    height: 946,
    alt: 'Air handler and ductwork installed in a residential attic space',
    caption: 'Ductwork installation',
  },
  atticDetail: {
    src: '/images/hoxair/hvac-hoxiar-pic.jpg',
    width: 1084,
    height: 974,
    alt: 'Close detail of attic HVAC equipment and condensate line routing',
    caption: 'Equipment installation in progress',
  },
}

// Photography used in the project gallery and homepage mosaic, in display order.
export const projectPhotos = [images.rooftopUnit, images.technicianAtWork, images.atticInstall, images.atticDetail]
