import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useState } from 'react'

import type { GalleryImage } from '../events'

// Full-screen photo viewer. Click a thumbnail to open it. Esc closes it.
export function Lightbox({
  images,
  index,
  onClose,
  onIndexChange,
}: {
  images: GalleryImage[]
  index: number | null
  onClose: () => void
  onIndexChange: (next: number) => void
}) {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setLoaded(false)
  }, [index])

  useEffect(() => {
    if (index === null) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') onIndexChange((index + 1) % images.length)
      if (event.key === 'ArrowLeft') onIndexChange((index - 1 + images.length) % images.length)
    }
    window.addEventListener('keydown', onKey)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
    }
  }, [index, images.length, onClose, onIndexChange])

  if (index === null) return null
  const image = images[index]

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Photo ${index + 1} of ${images.length}`}
      className="fixed inset-0 z-[100] flex flex-col bg-black/95"
      onClick={onClose}
    >
      <div className="flex items-center justify-between px-4 py-3 sm:px-6">
        <span className="text-[13px] tabular-nums text-white/70">
          {index + 1} / {images.length}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close photo viewer"
          className="grid size-11 place-items-center rounded-full text-white transition-colors hover:bg-white/10"
        >
          <X className="size-6" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-2 sm:px-16" onClick={(e) => e.stopPropagation()}>
        {!loaded && <span className="absolute text-[13px] text-white/60">Loading photo…</span>}
        <img
          key={image.src}
          src={image.src}
          alt={image.alt}
          onLoad={() => setLoaded(true)}
          onClick={onClose}
          className="max-h-full max-w-full cursor-zoom-out rounded-[14px] object-contain"
        />

        <button
          type="button"
          onClick={() => onIndexChange((index - 1 + images.length) % images.length)}
          aria-label="Previous photo"
          className="absolute left-2 grid size-11 place-items-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/80 sm:left-3"
        >
          <ChevronLeft className="size-6" />
        </button>
        <button
          type="button"
          onClick={() => onIndexChange((index + 1) % images.length)}
          aria-label="Next photo"
          className="absolute right-2 grid size-11 place-items-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/80 sm:right-3"
        >
          <ChevronRight className="size-6" />
        </button>
      </div>

      <p className="px-4 pb-6 pt-3 text-center text-[14px] text-white/80 sm:px-6">{image.caption}</p>
    </div>
  )
}
