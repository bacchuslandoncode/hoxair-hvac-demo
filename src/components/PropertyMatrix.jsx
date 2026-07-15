import { Reveal } from './Reveal.jsx'

const rows = [
  {
    id: 'residential',
    label: 'Residential',
    equipment: 'Split systems, attic air handlers, ductwork',
    access: 'Attic, side-yard condenser, interior closets',
    considerations: 'Single-family layout, existing ductwork condition',
  },
  {
    id: 'commercial-row',
    label: 'Commercial',
    equipment: 'Rooftop package units, commercial ductwork',
    access: 'Roof access, mechanical rooms',
    considerations: 'Longer run hours, larger or divided spaces',
  },
  {
    id: 'manufactured',
    label: 'Manufactured Homes',
    equipment: 'Equipment sized for manufactured-home layouts',
    access: 'Under-home or closet-mounted systems',
    considerations: 'Property-specific access and equipment fit',
  },
]

export function PropertyMatrix() {
  return (
    <section id="property-types" className="section property-matrix">
      <div className="container">
        <Reveal>
          <span className="motif-label motif-label--accent">Property Types</span>
          <h2 className="property-matrix__title">Service needs differ by property</h2>
          <p className="property-matrix__intro">
            HVAC work is scoped to the property. A general sense of how equipment and access typically differ:
          </p>
        </Reveal>

        <div className="property-matrix__grid" role="table" aria-label="HVAC considerations by property type">
          <div className="property-matrix__row property-matrix__row--head" role="row">
            <span role="columnheader"></span>
            <span role="columnheader">Typical equipment</span>
            <span role="columnheader">Access</span>
            <span role="columnheader">Considerations</span>
          </div>
          {rows.map((row, index) => (
            <Reveal
              key={row.id}
              as="div"
              delay={index * 0.05}
              id={row.id === 'manufactured' ? 'manufactured' : undefined}
              className="property-matrix__row"
            >
              <span className="property-matrix__label" role="rowheader">{row.label}</span>
              <span role="cell">{row.equipment}</span>
              <span role="cell">{row.access}</span>
              <span role="cell">{row.considerations}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
