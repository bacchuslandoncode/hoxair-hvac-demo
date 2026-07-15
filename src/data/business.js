// Centralized business data for HoxAir Heating & Cooling, LLC.
// Concept site. Do not present as independently verified.

export const business = {
  name: 'HoxAir Heating & Cooling, LLC',
  shortName: 'HoxAir',
  owner: 'Jason Hoxie',
  ownerRole: 'Owner / Operator',
  city: 'Phoenix',
  state: 'AZ',
  zip: '85053',
  addressLine: 'Phoenix, Arizona 85053',
  serviceArea: 'Valleywide',
  phone: '(623) 698-6406',
  phoneHref: 'tel:+16236986406',
  smsHref: 'sms:+16236986406',
  email: 'contactus@hoxair.com',
  emailHref: 'mailto:contactus@hoxair.com',
  facebook: 'https://www.facebook.com/HoxAir',
  bbb: {
    status: 'BBB Accredited Business',
    rating: 'A',
  },
  experienceYears: '20+',
  customerTypes: ['Residential', 'Commercial', 'Manufactured Homes'],
  license: {
    roc: '354087', // VERIFY_AZ_ROC_BEFORE_OUTREACH
    class: 'CR-39',
    className: 'Air Conditioning and Refrigeration',
  },
}

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Contact', to: '/contact' },
]
