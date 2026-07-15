// Centralized business data for HoxAir Heating & Cooling, LLC.
// Concept site. Do not present as independently verified.
// See docs/HOXAIR-RESEARCH.md for source, date, and confidence level of each fact.

export const business = {
  name: 'HoxAir Heating & Cooling, LLC',
  shortName: 'HoxAir',
  owner: 'Jason Hoxie',
  ownerRole: 'Owner Member',
  city: 'Phoenix',
  state: 'AZ',
  zip: '85053',
  addressLine: 'Phoenix, Arizona 85053',
  serviceArea: 'Valleywide',
  serviceCities: ['Phoenix', 'Ahwatukee', 'Sun City', 'Surprise', 'Mesa', 'Tempe', 'Scottsdale', 'Buckeye', 'Gilbert', 'Avondale'],
  phone: '(623) 698-6406',
  phoneHref: 'tel:+16236986406',
  smsHref: 'sms:+16236986406',
  email: 'contactus@hoxair.com',
  emailHref: 'mailto:contactus@hoxair.com',
  facebook: 'https://www.facebook.com/HoxAir',
  instagram: 'https://www.instagram.com/hoxair',
  bbb: {
    status: 'BBB Accredited Business',
    rating: 'A',
    accreditedSince: 'September 24, 2024',
  },
  // Jason Hoxie's HVAC industry experience, not the age of the LLC. Keep these separate.
  experienceYears: '25',
  experienceExactYearsVerified: true, // stated on both official Facebook and Instagram bios
  foundedYear: '2024',
  foundedDate: 'July 30, 2024',
  bondedInsured: true,
  bondedInsuredVerified: false, // self-reported by HoxAir on Facebook/Instagram, not independently confirmed
  hoursVerified: false, // Facebook hours panel is login-gated; not published on the site
  manufacturedHomeVerified: false, // retained from original project scope, not independently confirmed this research pass
  customerTypes: ['Residential', 'Commercial', 'Manufactured Homes'],
  license: {
    roc: '354087', // VERIFY_AZ_ROC_BEFORE_OUTREACH
    class: 'CR-39',
    className: 'Air Conditioning and Refrigeration',
    rocVerified: false, // Arizona ROC portal could not be queried this session
  },
}

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Contact', to: '/contact' },
]
