import { useState } from 'react'
import { Reveal } from './Reveal.jsx'
import { Lightbox } from './Lightbox.jsx'

export function ProjectGallery({ photos, variant = 'grid' }) {
  const [activeIndex, setActiveIndex] = useState(null)

  return (
    <>
      <div className={variant === 'mosaic' ? 'project-mosaic' : variant === 'duo' ? 'project-duo' : 'project-grid-full'}>
        {photos.map((photo, index) => (
          <Reveal key={photo.src} delay={index * 0.04} className="project-frame project-frame--clickable">
            <button
              type="button"
              className="project-frame__trigger"
              onClick={() => setActiveIndex(index)}
              aria-label={`View larger image: ${photo.caption || photo.alt}`}
            >
              <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" />
              {photo.category && <span className="project-frame__category">{photo.category}</span>}
              {photo.caption && <span className="project-frame__tag">{photo.caption}</span>}
            </button>
          </Reveal>
        ))}
      </div>

      <Lightbox
        photos={photos}
        index={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={setActiveIndex}
      />
    </>
  )
}
