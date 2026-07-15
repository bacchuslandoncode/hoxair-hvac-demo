// Supportable service list for HoxAir Heating & Cooling.
// Grouped for the Services page; homepage picks a subset for the editorial overview.

export const serviceGroups = [
  {
    id: 'cooling',
    label: 'Cooling',
    services: [
      {
        id: 'ac-repair',
        label: 'AC Repair',
        summary:
          'Diagnosis and repair for residential and commercial air conditioning systems that are underperforming, short cycling, or not cooling.',
      },
      {
        id: 'ac-install',
        label: 'AC Installation & Replacement',
        summary:
          'Full system replacement and new installation for homes and businesses, sized to the space being cooled.',
      },
      {
        id: 'maintenance',
        label: 'Preventive Maintenance',
        summary:
          'Seasonal inspection of coils, refrigerant charge, electrical connections, and airflow to help systems run as intended.',
      },
      {
        id: 'mini-split',
        label: 'Mini-Split Systems',
        summary:
          'Installation and service for ductless mini-split systems in additions, converted spaces, and rooms without existing ductwork.',
      },
    ],
  },
  {
    id: 'heating-airflow',
    label: 'Heating & Airflow',
    services: [
      {
        id: 'heating',
        label: 'Heating Service',
        summary:
          'Inspection and repair of heating equipment, including startup checks before the cooler months in the Valley.',
      },
      {
        id: 'ductwork',
        label: 'Ductwork',
        summary:
          'Duct installation, repair, and modification to correct airflow issues and support new or replacement equipment.',
      },
    ],
  },
  {
    id: 'property-types',
    label: 'Property Types',
    services: [
      {
        id: 'residential',
        label: 'Residential HVAC',
        summary: 'Heating and cooling service for single-family homes across the Valley.',
      },
      {
        id: 'commercial',
        label: 'Commercial HVAC',
        summary: 'Service for rooftop package units and commercial systems at business properties.',
      },
      {
        id: 'manufactured',
        label: 'Manufactured-Home HVAC',
        summary: 'HVAC service scoped to the equipment and layout used in manufactured and mobile homes.',
      },
    ],
  },
]

export const allServices = serviceGroups.flatMap((group) => group.services)
