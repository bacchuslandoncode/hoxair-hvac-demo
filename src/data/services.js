// Supportable service list for HoxAir Heating & Cooling.
// Grouped for the Services page; homepage picks a subset for the editorial overview.

export const serviceGroups = [
  {
    id: 'cooling',
    label: 'Cooling Service',
    covers: 'AC diagnosis and repair, cooling-system service, new AC installation, full system replacement, and preventive maintenance.',
    commonReasons: 'A system that is not cooling, is short cycling, is running longer than it used to, or is due for a seasonal check before summer.',
    propertyTypes: 'Residential and commercial properties.',
    services: [
      {
        id: 'ac-repair',
        label: 'AC Diagnosis & Repair',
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
    ],
  },
  {
    id: 'heating',
    label: 'Heating Service',
    covers: 'Heating-system service, heating repair, and heating equipment replacement.',
    commonReasons: 'A heating system that needs a startup check, is not producing consistent heat, or is old enough to be considered for replacement.',
    propertyTypes: 'Residential and commercial properties.',
    services: [
      {
        id: 'heating-service',
        label: 'Heating System Service',
        summary:
          'Inspection and repair of heating equipment, including startup checks before the cooler months in the Valley.',
      },
      {
        id: 'heating-replacement',
        label: 'Heating Equipment Replacement',
        summary: 'Replacement of aging or failing heating equipment with a system sized for the property.',
      },
    ],
  },
  {
    id: 'airflow',
    label: 'Airflow & Ductwork',
    covers: 'New ductwork, ductwork replacement, and other airflow-related HVAC work.',
    commonReasons: 'Uneven temperatures room to room, ductwork tied to a system replacement, or airflow that feels weaker than it should.',
    propertyTypes: 'Residential and commercial properties.',
    services: [
      {
        id: 'ductwork',
        label: 'Ductwork',
        summary:
          'Duct installation, repair, and modification to correct airflow issues and support new or replacement equipment.',
      },
      {
        id: 'airflow',
        label: 'Airflow-Related Service',
        summary: 'Diagnosing and addressing airflow issues connected to ductwork, equipment sizing, or system layout.',
      },
    ],
  },
  {
    id: 'mini-split',
    label: 'Mini-Split Systems',
    covers: 'Mini-split installation and service for ductless equipment.',
    commonReasons: 'A room addition, converted garage, or space without existing ductwork that needs dedicated cooling or heating.',
    propertyTypes: 'Residential and commercial properties.',
    services: [
      {
        id: 'mini-split-install',
        label: 'Mini-Split Installation',
        summary:
          'Installation of ductless mini-split systems in additions, converted spaces, and rooms without existing ductwork.',
      },
      {
        id: 'mini-split-service',
        label: 'Mini-Split Service',
        summary: 'Service and repair for existing ductless mini-split equipment.',
      },
    ],
  },
  {
    id: 'commercial',
    label: 'Commercial HVAC',
    covers: 'Commercial maintenance, service, installation, rooftop cooling equipment, and multi-unit commercial projects.',
    commonReasons: 'A rooftop package unit that needs service, a commercial space adding or replacing equipment, or a property with multiple units to maintain.',
    propertyTypes: 'Commercial buildings.',
    services: [
      {
        id: 'commercial-service',
        label: 'Commercial Maintenance & Service',
        summary: 'Ongoing maintenance and service calls for commercial HVAC equipment, including rooftop package units.',
      },
      {
        id: 'commercial-install',
        label: 'Commercial Installation',
        summary: 'Installation of commercial cooling equipment, including multi-unit projects.',
      },
    ],
  },
  {
    id: 'property-types',
    label: 'Property Types',
    covers: 'Residential properties, commercial buildings, and manufactured homes.',
    commonReasons: 'Every property type has different equipment and access considerations, from single-family attics to rooftop commercial units to manufactured-home systems.',
    propertyTypes: 'Residential, commercial, and manufactured homes.',
    services: [
      {
        id: 'residential',
        label: 'Residential HVAC',
        summary: 'Heating and cooling service for single-family homes across the Valley.',
      },
      {
        id: 'commercial-property',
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
