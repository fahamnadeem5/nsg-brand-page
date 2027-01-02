import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import type { GalleryImage } from '../events'

// Full-screen photo viewer. Click a thumbnail to open it. Esc closes it.
// Focus moves into the viewer, Tab stays inside it, and focus returns to the
// photo button on close.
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
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const openerRef = useRef<HTMLElement | null>(null)
  const wasOpen = useRef(false)
  const open = index !== null

  useEffect(() => {
    setLoaded(false)
  }, [index])

  // Remember the button that opened the viewer, then give focus back to it.
  useEffect(() => {
    if (open && !wasOpen.current) {
      openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
      closeRef.current?.focus()
    }
    if (!open && wasOpen.current) {
      openerRef.current?.focus()
    }
    wasOpen.current = open
  }, [open])

  useEffect(() => {
    if (index === null) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') onIndexChange((index + 1) % images.length)
      if (event.key === 'ArrowLeft') onIndexChange((index - 1 + images.length) % images.length)
      if (event.key === 'Tab') {
        const root = dialogRef.current
        if (!root) return
        const items = Array.from(root.querySelectorAll<HTMLElement>('button'))
        if (items.length === 0) return
        const first = items[0]
        const last = items[items.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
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
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Photo ${index + 1} of ${images.length}`}
      className="overscroll-contain fixed inset-0 z-[100] flex flex-col bg-black/95"
      onClick={onClose}
    >
      <div className="flex items-center justify-between px-4 py-3 sm:px-6">
        <span aria-live="polite" className="text-[13px] tabular-nums text-white/70">
          {index + 1} / {images.length}
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close photo viewer"
          className="grid size-11 place-items-center rounded-full text-white transition-colors hover:bg-white/10"
        >
          <X aria-hidden className="size-6" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-2 sm:px-16" onClick={(e) => e.stopPropagation()}>
        {!loaded && <span className="absolute text-[13px] text-white/60">Loading photo…</span>}
        <img
          key={image.src}
          src={image.src}
          alt={image.alt}
          loading="eager"
          decoding="async"
          onLoad={() => setLoaded(true)}
          onClick={onClose}
          className="max-h-full max-w-full cursor-zoom-out rounded-brand object-contain"
        />

        <button
          type="button"
          onClick={() => onIndexChange((index - 1 + images.length) % images.length)}
          aria-label="Previous photo"
          className="absolute left-2 grid size-11 place-items-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/80 sm:left-3"
        >
          <ChevronLeft aria-hidden className="size-6" />
        </button>
        <button
          type="button"
          onClick={() => onIndexChange((index + 1) % images.length)}
          aria-label="Next photo"
          className="absolute right-2 grid size-11 place-items-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/80 sm:right-3"
        >
          <ChevronRight aria-hidden className="size-6" />
        </button>
      </div>

      <p className="px-4 pb-6 pt-3 text-center text-[14px] text-white/80 sm:px-6">{image.caption}</p>
    </div>
  )
}
