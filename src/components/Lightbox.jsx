import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

export function Lightbox({ photos, index, onClose, onNavigate }) {
  const closeRef = useRef(null)
  const open = index !== null

  useEffect(() => {
    if (!open) return undefined

    closeRef.current?.focus()

    const handleKey = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') onNavigate((index + 1) % photos.length)
      if (event.key === 'ArrowLeft') onNavigate((index - 1 + photos.length) % photos.length)
    }

    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [open, index, photos.length, onClose, onNavigate])

  if (!open) return null

  const photo = photos[index]

  return createPortal(
    <AnimatePresence>
      <motion.div
        className="lightbox"
        role="dialog"
        aria-modal="true"
        aria-label={photo.caption || photo.alt}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={(event) => {
          if (event.target === event.currentTarget) onClose()
        }}
      >
        <button ref={closeRef} type="button" className="lightbox__close" onClick={onClose} aria-label="Close image">
          <X size={22} />
        </button>

        {photos.length > 1 && (
          <button
            type="button"
            className="lightbox__nav lightbox__nav--prev"
            onClick={() => onNavigate((index - 1 + photos.length) % photos.length)}
            aria-label="Previous image"
          >
            <ChevronLeft size={26} />
          </button>
        )}

        <figure className="lightbox__figure">
          <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} />
          {photo.caption && <figcaption>{photo.caption}</figcaption>}
        </figure>

        {photos.length > 1 && (
          <button
            type="button"
            className="lightbox__nav lightbox__nav--next"
            onClick={() => onNavigate((index + 1) % photos.length)}
            aria-label="Next image"
          >
            <ChevronRight size={26} />
          </button>
        )}
      </motion.div>
    </AnimatePresence>,
    document.body,
  )
}
