import { useEffect, useRef, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import type { GalleryImage } from '../../data/profile'
import Lightbox from './Lightbox'

/** Thumbnails are 800 px wide; their height keeps each image's own ratio. */
const THUMB_W = 800
/** Varied ratios so the placeholder masonry reads as a gallery. */
const placeholderRatios = ['4 / 5', '1 / 1', '4 / 3', '3 / 4', '16 / 10', '1 / 1']
const pad = (n: number) => String(n).padStart(2, '0')

/** 1 column on phones, 2 from 640 px, 3 from 1200 px (the site's sm / lg breakpoints). */
function useColumns() {
  const get = () => (typeof window === 'undefined' ? 3 : window.matchMedia('(min-width: 1200px)').matches ? 3 : window.matchMedia('(min-width: 640px)').matches ? 2 : 1)
  const [cols, setCols] = useState(get)
  useEffect(() => {
    const queries = ['(min-width: 640px)', '(min-width: 1200px)'].map((q) => window.matchMedia(q))
    const update = () => setCols(get())
    queries.forEach((q) => q.addEventListener('change', update))
    return () => queries.forEach((q) => q.removeEventListener('change', update))
  }, [])
  return cols
}

/** Masonry in reading order: each item goes to the currently shortest column. */
function distribute<T>(items: T[], cols: number, ratio: (item: T) => number) {
  const columns: { i: number; item: T }[][] = Array.from({ length: cols }, () => [])
  const heights = new Array(cols).fill(0)
  items.forEach((item, i) => {
    const c = heights.indexOf(Math.min(...heights))
    columns[c].push({ i, item })
    heights[c] += ratio(item)
  })
  return columns
}

/**
 * Masonry gallery: images keep their original proportions (never cropped).
 * With no images yet it shows clearly labelled placeholders.
 */
export default function Gallery({ images, title, placeholders = 6 }: { images: GalleryImage[]; title: string; placeholders?: number }) {
  const [open, setOpen] = useState<number | null>(null)
  const cols = useColumns()
  const thumbs = useRef<(HTMLButtonElement | null)[]>([])
  const lastShown = useRef(0)

  const close = () => {
    if (open !== null) lastShown.current = open
    setOpen(null)
  }
  // After the exit animation (the app is inert until then): focus the thumbnail of the last image shown.
  const restoreFocus = () => thumbs.current[lastShown.current]?.focus({ preventScroll: true })

  if (images.length === 0) {
    return (
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3" aria-label="Galería pendiente">
        {Array.from({ length: placeholders }, (_, i) => (
          <li
            key={i}
            className="flex flex-col items-center justify-center gap-2 rounded-[20px] border border-dashed border-background/20 bg-background/[0.03] text-center"
            style={{ aspectRatio: placeholderRatios[i % placeholderRatios.length] }}
          >
            <span className="kicker text-glow">Pendiente</span>
            <span className="text-sm text-background/50">Imagen {pad(i + 1)}</span>
          </li>
        ))}
      </ul>
    )
  }

  return (
    <>
      <div className="flex items-start gap-4 md:gap-6" role="list" aria-label={`Galería de ${title}`}>
        {distribute(images, cols, (img) => img.height / img.width).map((column, c) => (
          <div key={c} className="flex min-w-0 flex-1 flex-col gap-4 md:gap-6">
            {column.map(({ i, item: img }) => (
              <div key={img.base} role="listitem">
                <button
                  ref={(el) => {
                    thumbs.current[i] = el
                  }}
                  type="button"
                  onClick={() => setOpen(i)}
                  aria-label={`Ampliar imagen ${i + 1} de ${images.length}: ${img.alt}`}
                  data-cursor="Ver"
                  className="group block w-full overflow-hidden rounded-[20px] bg-background/[0.04] ring-1 ring-background/10 transition-[box-shadow,translate] duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_24px_60px_-28px_rgba(245,71,3,0.6)] hover:ring-primary/60 focus-visible:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-void motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  <img
                    src={`${img.base}-thumb.webp`}
                    alt=""
                    width={THUMB_W}
                    height={Math.round((THUMB_W * img.height) / img.width)}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </button>
              </div>
            ))}
          </div>
        ))}
      </div>
      <AnimatePresence onExitComplete={restoreFocus}>
        {open !== null && <Lightbox key="lightbox" images={images} index={open} title={title} onIndex={setOpen} onClose={close} />}
      </AnimatePresence>
    </>
  )
}
