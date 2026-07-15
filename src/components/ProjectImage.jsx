export function ProjectImage({ image, tag, className = '' }) {
  return (
    <div className={`project-frame ${className}`}>
      <img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" />
      {tag && <span className="project-frame__tag">{tag}</span>}
    </div>
  )
}
