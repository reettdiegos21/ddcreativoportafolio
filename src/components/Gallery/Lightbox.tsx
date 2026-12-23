import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import type { GalleryImage } from '../../data/profile'
import { lockScroll, unlockScroll } from '../../lib/smooth-scroll'

const thumb = (img: GalleryImage) => `${img.base}-thumb.webp`
const full = (img: GalleryImage) => `${img.base}-full.webp`

function Icon({ d }: { d: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path d={d} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
const icons = {
  prev: 'M10 3L5 8l5 5',
  next: 'M6 3l5 5-5 5',
  close: 'M3.5 3.5l9 9M12.5 3.5l-9 9',
  expand: 'M2 6V2h4M14 6V2h-4M2 10v4h4M14 10v4h-4',
  collapse: 'M6 2v4H2M10 2v4h4M6 14v-4H2M10 14v-4h4',
}

const btn =
  'flex size-12 shrink-0 items-center justify-center rounded-full bg-background/[0.08] text-background ring-1 ring-background/20 backdrop-blur-md transition-colors hover:bg-background hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-primary disabled:pointer-events-none disabled:opacity-30'

/**
 * Full-viewport image viewer: arrows, keyboard, swipe, counter, optional fullscreen.
 * Rendered in a portal on <body>; the app root is made inert while it is open.
 */
export default function Lightbox({
  images,
  index,
  title,
  onIndex,
  onClose,
}: {
  images: GalleryImage[]
  index: number
  title: string
  onIndex: (i: number) => void
  onClose: () => void
}) {
  const reduced = useReducedMotion()
  const dialog = useRef<HTMLDivElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const swipe = useRef<{ x: number; y: number; id: number } | null>(null)
  const [dir, setDir] = useState(0)
  const [isFull, setIsFull] = useState(false)
  const canFullscreen = typeof document !== 'undefined' && !!document.fullscreenEnabled
  const total = images.length
  const img = images[index]

  const go = useCallback(
    (step: number) => {
      const next = index + step
      if (next < 0 || next >= total) return
      setDir(step)
      onIndex(next)
    },
    [index, total, onIndex],
  )

  // Open: lock page scroll, make the app inert, focus the close button. Close: undo.
  useEffect(() => {
    const root = document.getElementById('root')
    lockScroll()
    root?.setAttribute('inert', '')
    closeBtn.current?.focus({ preventScroll: true })
    return () => {
      root?.removeAttribute('inert')
      unlockScroll()
      if (document.fullscreenElement) void document.exitFullscreen().catch(() => {})
    }
  }, [])

  // Preload the neighbours so next/previous show instantly.
  useEffect(() => {
    for (const i of [index - 1, index + 1]) {
      if (images[i]) new Image().src = full(images[i])
    }
  }, [index, images])

  useEffect(() => {
    const onChange = () => setIsFull(document.fullscreenElement === dialog.current)
    document.addEventListener('fullscreenchange', onChange)
    return () => document.removeEventListener('fullscreenchange', onChange)
  }, [])

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault()
      onClose()
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      go(1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      go(-1)
    } else if (e.key === 'Tab') {
      // Keep focus inside the dialog.
      const items = [...(dialog.current?.querySelectorAll<HTMLElement>('button:not(:disabled)') ?? [])]
      if (items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
  }

  const toggleFullscreen = () => {
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => {})
    else void dialog.current?.requestFullscreen().catch(() => {})
  }

  // Horizontal swipe on touch screens.
  const onPointerDown = (e: ReactPointerEvent) => {
    if (e.pointerType === 'mouse') return
    swipe.current = { x: e.clientX, y: e.clientY, id: e.pointerId }
  }
  const onPointerUp = (e: ReactPointerEvent) => {
    const s = swipe.current
    swipe.current = null
    if (!s || s.id !== e.pointerId) return
    const dx = e.clientX - s.x
    const dy = e.clientY - s.y
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.2) go(dx < 0 ? 1 : -1)
  }

  if (!img) return null
  const offset = reduced ? 0 : 60

  return createPortal(
    <motion.div
      ref={dialog}
      role="dialog"
      aria-modal="true"
      aria-label={`Visor de imágenes · ${title}`}
      onKeyDown={onKeyDown}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduced ? 0 : 0.3 }}
      className="fixed inset-0 z-[88] flex flex-col bg-void/95 text-background backdrop-blur-sm"
      style={{ paddingTop: 'env(safe-area-inset-top)', paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="flex items-center justify-between gap-3 px-4 py-3 md:px-8 md:py-5">
        <p className="kicker text-background/70" aria-live="polite" aria-atomic="true">
          <span className="text-glow tabular-nums">{index + 1}</span> de <span className="tabular-nums">{total}</span>
          <span className="sr-only">. {img.alt}</span>
        </p>
        <div className="flex items-center gap-2">
          {canFullscreen && (
            <button type="button" className={btn} onClick={toggleFullscreen} aria-label={isFull ? 'Salir de pantalla completa' : 'Ver en pantalla completa'}>
              <Icon d={isFull ? icons.collapse : icons.expand} />
            </button>
          )}
          <button ref={closeBtn} type="button" className={btn} onClick={onClose} aria-label="Cerrar visor">
            <Icon d={icons.close} />
          </button>
        </div>
      </div>

      {/* Stage: a click on the empty area closes; swipes change image. */}
      <div
        className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-4 md:px-24 md:pb-8"
        style={{ touchAction: 'pan-y pinch-zoom' }}
        onClick={(e) => e.target === e.currentTarget && onClose()}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (swipe.current = null)}
      >
        <AnimatePresence mode="popLayout" initial={false} custom={dir}>
          <motion.img
            key={img.base}
            src={full(img)}
            srcSet={`${thumb(img)} 800w, ${full(img)} 2000w`}
            sizes="100vw"
            width={img.width}
            height={img.height}
            alt={img.alt}
            decoding="async"
            draggable={false}
            initial={{ opacity: 0, x: dir * offset }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -dir * offset }}
            transition={{ duration: reduced ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="max-h-full w-auto max-w-full rounded-[12px] object-contain shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] select-none"
            style={{ height: 'auto' }}
          />
        </AnimatePresence>

        <div className="pointer-events-none absolute inset-x-3 bottom-4 flex justify-between md:inset-x-6 md:top-1/2 md:bottom-auto md:-translate-y-1/2">
          <button type="button" className={`${btn} pointer-events-auto`} onClick={() => go(-1)} disabled={index === 0} aria-label="Imagen anterior">
            <Icon d={icons.prev} />
          </button>
          <button type="button" className={`${btn} pointer-events-auto`} onClick={() => go(1)} disabled={index === total - 1} aria-label="Imagen siguiente">
            <Icon d={icons.next} />
          </button>
        </div>
      </div>
    </motion.div>,
    document.body,
  )
}
