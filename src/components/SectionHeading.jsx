export function SectionHeading({ eyebrow, title, description, level = 2 }) {
  const Heading = `h${level}`
  return (
    <div className="section-heading">
      {eyebrow && <div className="section-heading__eyebrow">{eyebrow}</div>}
      <Heading>{title}</Heading>
      {description && <p>{description}</p>}
    </div>
  )
}
