import { useCallback, useEffect, useId, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent } from 'react'
import { preload } from 'react-dom'
import type { AlbumImage } from '../../data/profile'
import { lockScroll, unlockScroll } from '../../lib/smooth-scroll'
import './FlipAlbum.css'

/**
 * 3D flip album (React port of the "galeria-book-3d" reference).
 * Sheet n shows images 2n-1 (front) and 2n (back); an odd last back stays blank paper.
 * State is the number of open sheets: sheets 0..opened-1 are turned (always contiguous,
 * since only the top sheet of each stack can be reached).
 */

const WIDTHS = [960, 1440, 1920] as const
const srcSet = (base: string) => WIDTHS.map((w) => `${base}-${w}.webp ${w}w`).join(', ')
const SIZES_NORMAL = '(min-width: 1312px) 620px, 50vw'
const SIZES_FULL = '50vw'
/** Sheets whose images load up front (cover + first spreads). */
const EAGER = 3
/** Sheets loaded ahead of the current spread. */
const AHEAD = 2

type Mode = 'off' | 'native' | 'simulated'
type Sheet = { front: AlbumImage; back?: AlbumImage }

type FsDocument = Document & {
  webkitFullscreenElement?: Element | null
  webkitFullscreenEnabled?: boolean
  webkitExitFullscreen?: () => Promise<void> | void
}
type FsElement = HTMLElement & { webkitRequestFullscreen?: (options?: FullscreenOptions) => Promise<void> | void }
type LockableOrientation = ScreenOrientation & { lock?: (orientation: string) => Promise<void>; unlock?: () => void }

function Icon({ d, size = 16 }: { d: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden>
      <path d={d} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
const icons = {
  expand: 'M2 6V2h4M14 6V2h-4M2 10v4h4M14 10v4h-4',
  collapse: 'M6 2v4H2M10 2v4h4M6 14v-4H2M10 14v-4h4',
  prev: 'M10 3L5 8l5 5',
  next: 'M6 3l5 5-5 5',
  close: 'M3.5 3.5l9 9M12.5 3.5l-9 9',
  book: 'M8 3.5C6.5 2.5 4 2.3 2 2.8v10c2-.5 4.5-.3 6 .7 1.5-1 4-1.2 6-.7v-10c-2-.5-4.5-.3-6 .7zM8 3.5v10',
  rotate: 'M3 8a5 5 0 0 1 8.5-3.5L13 6M13 2.5V6H9.5M13 8a5 5 0 0 1-8.5 3.5L3 10M3 13.5V10h3.5',
}

export default function FlipAlbum({
  images,
  label,
  words = ['Diseño', 'Institucional'],
}: {
  images: AlbumImage[]
  /** Accessible name of the album region. */
  label: string
  /** Two background words (decorative). */
  words?: [string, string]
}) {
  const sheets = useMemo(() => {
    const out: Sheet[] = []
    for (let i = 0; i < images.length; i += 2) out.push({ front: images[i], back: images[i + 1] })
    return out
  }, [images])
  const total = sheets.length

  const [opened, setOpened] = useState(0)
  /** Top open sheet before the latest change: drives the closing stagger. */
  const [last, setLast] = useState(-1)
  const [mode, setMode] = useState<Mode>('off')
  const [rotateHint, setRotateHint] = useState(false)
  const [loadedUpTo, setLoadedUpTo] = useState(EAGER - 1)

  const rootRef = useRef<HTMLElement>(null)
  const fsButtonRef = useRef<HTMLButtonElement>(null)
  const exitButtonRef = useRef<HTMLButtonElement>(null)
  const sheetRefs = useRef<(HTMLDivElement | null)[]>([])
  const openedRef = useRef(0)
  const modeRef = useRef<Mode>('off')
  const orientationLocked = useRef(false)
  const hintTimer = useRef(0)
  modeRef.current = mode

  const fullscreen = mode !== 'off'
  const helpId = useId()

  // Cover first: preload with the same srcset/sizes the <img> will use.
  if (sheets[0]) {
    preload(`${sheets[0].front.base}-960.webp`, { as: 'image', imageSrcSet: srcSet(sheets[0].front.base), imageSizes: SIZES_NORMAL, fetchPriority: 'high' })
  }

  const go = useCallback(
    (next: number) => {
      const prev = openedRef.current
      const n = Math.max(0, Math.min(total, next))
      if (n === prev) return
      openedRef.current = n
      setLast(prev - 1)
      setOpened(n)
    },
    [total],
  )
  const toggle = (i: number) => go(i < openedRef.current ? i : i + 1)

  // Load images progressively around the current spread (never unload).
  useEffect(() => {
    setLoadedUpTo((m) => Math.max(m, opened + (fullscreen ? AHEAD + 1 : AHEAD)))
  }, [opened, fullscreen])

  // Keep keyboard focus on a reachable sheet after the stacks change.
  useEffect(() => {
    const active = document.activeElement as HTMLElement | null
    const idx = active?.dataset.sheet
    if (idx === undefined || !rootRef.current?.contains(active)) return
    const i = Number(idx)
    if (i === opened || i === opened - 1) return
    const target = i < opened || opened === total ? opened - 1 : opened
    sheetRefs.current[Math.max(0, target)]?.focus({ preventScroll: true })
  }, [opened, total])

  /* ---------- Orientation (mobile portrait) ---------- */
  const showRotateHint = useCallback(() => {
    setRotateHint(true)
    window.clearTimeout(hintTimer.current)
    hintTimer.current = window.setTimeout(() => setRotateHint(false), 4000)
  }, [])

  const lockLandscape = useCallback(async () => {
    const portrait = window.matchMedia('(orientation: portrait)').matches
    const touch = window.matchMedia('(pointer: coarse)').matches
    if (!portrait || !touch) return
    const o = screen.orientation as LockableOrientation | undefined
    try {
      if (!o?.lock) throw new Error('unsupported')
      await o.lock('landscape')
      orientationLocked.current = true
    } catch {
      showRotateHint()
    }
  }, [showRotateHint])

  const releaseOrientation = useCallback(() => {
    if (orientationLocked.current) {
      try {
        ;(screen.orientation as LockableOrientation).unlock?.()
      } catch {
        /* already released */
      }
      orientationLocked.current = false
    }
    window.clearTimeout(hintTimer.current)
    setRotateHint(false)
  }, [])

  /* ---------- Fullscreen ---------- */
  const afterExit = useCallback(() => {
    releaseOrientation()
    requestAnimationFrame(() => fsButtonRef.current?.focus({ preventScroll: true }))
  }, [releaseOrientation])

  const closeSimulated = useCallback(() => {
    const el = rootRef.current
    if (el?.hasAttribute('popover')) {
      try {
        el.hidePopover()
      } catch {
        /* not showing */
      }
      el.removeAttribute('popover')
    }
    unlockScroll()
  }, [])

  const enter = useCallback(async () => {
    const el = rootRef.current as FsElement | null
    if (!el) return
    const doc = document as FsDocument
    const request = el.requestFullscreen ?? el.webkitRequestFullscreen
    const enabled = document.fullscreenEnabled ?? doc.webkitFullscreenEnabled
    if (request && enabled) {
      try {
        await request.call(el, { navigationUI: 'hide' })
        void lockLandscape()
        return
      } catch {
        /* fall back to the simulated layer */
      }
    }
    // Simulated fullscreen (e.g. iPhone Safari): fixed layer, in the top layer when popovers exist.
    if (typeof el.showPopover === 'function') {
      el.setAttribute('popover', 'manual')
      el.showPopover()
    }
    lockScroll()
    setMode('simulated')
    void lockLandscape()
  }, [lockLandscape])

  const exit = useCallback(() => {
    if (modeRef.current === 'native') {
      const doc = document as FsDocument
      void (document.exitFullscreen ?? doc.webkitExitFullscreen)?.call(document)
    } else if (modeRef.current === 'simulated') {
      closeSimulated()
      setMode('off')
      afterExit()
    }
  }, [afterExit, closeSimulated])

  // Move focus into the fullscreen controls once they are shown.
  useEffect(() => {
    if (fullscreen) exitButtonRef.current?.focus({ preventScroll: true })
  }, [fullscreen])

  // Global listeners, registered once (handlers read state through refs).
  const goRef = useRef(go)
  const exitRef = useRef(exit)
  const afterExitRef = useRef(afterExit)
  goRef.current = go
  exitRef.current = exit
  afterExitRef.current = afterExit

  useEffect(() => {
    const doc = document as FsDocument
    const onFullscreenChange = () => {
      const el = rootRef.current
      const active = !!el && (document.fullscreenElement ?? doc.webkitFullscreenElement) === el
      if (active) setMode('native')
      else if (modeRef.current === 'native') {
        setMode('off')
        afterExitRef.current()
      }
    }
    const onKeyDown = (e: KeyboardEvent) => {
      const m = modeRef.current
      const within = !!rootRef.current?.contains(document.activeElement)
      if (m === 'off' && !within) return
      if (e.key === 'ArrowRight') {
        e.preventDefault()
        goRef.current(openedRef.current + 1)
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        goRef.current(openedRef.current - 1)
      } else if (e.key === 'Escape' && m === 'simulated') {
        e.preventDefault()
        exitRef.current()
      }
    }
    // Click outside the album closes every sheet (normal mode only).
    const onClick = (e: MouseEvent) => {
      if (modeRef.current !== 'off' || openedRef.current === 0) return
      const t = e.target as Element | null
      if (t?.closest?.('.galeria-book-3d__item, .flip-album button')) return
      goRef.current(0)
    }
    document.addEventListener('fullscreenchange', onFullscreenChange)
    document.addEventListener('webkitfullscreenchange', onFullscreenChange)
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('click', onClick)
    return () => {
      document.removeEventListener('fullscreenchange', onFullscreenChange)
      document.removeEventListener('webkitfullscreenchange', onFullscreenChange)
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('click', onClick)
    }
  }, [])

  // Leave fullscreen cleanly if the page unmounts while it is active.
  useEffect(
    () => () => {
      const doc = document as FsDocument
      if (modeRef.current === 'simulated') closeSimulated()
      if (modeRef.current === 'native' && (document.fullscreenElement ?? doc.webkitFullscreenElement)) void document.exitFullscreen?.()
      releaseOrientation()
    },
    [closeSimulated, releaseOrientation],
  )

  /* ---------- Render ---------- */
  const sizes = fullscreen ? SIZES_FULL : SIZES_NORMAL
  const status =
    opened === 0 ? `Álbum cerrado. Portada visible. ${total} hojas.` : opened === total ? `Todas las hojas abiertas.` : `Hoja ${opened} de ${total} abierta.`

  const face = (img: AlbumImage | undefined, side: 'front' | 'back', i: number) => {
    const cls = `galeria-book-3d__face galeria-book-3d__face--${side}`
    if (!img || i > loadedUpTo) return <div className={cls} aria-hidden />
    const cover = i === 0 && side === 'front'
    return (
      <img
        className={cls}
        src={`${img.base}-960.webp`}
        srcSet={srcSet(img.base)}
        sizes={sizes}
        width={1920}
        height={1080}
        alt={img.alt}
        // Native lazy loading misjudges sheets turned in 3D: anything turned or about to turn loads eagerly.
        loading={i < EAGER || i <= opened + 1 ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={cover ? 'high' : undefined}
        draggable={false}
      />
    )
  }

  const onSheetKey = (e: ReactKeyboardEvent, i: number) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      toggle(i)
    }
  }

  const fsLabel = fullscreen ? 'Salir de pantalla completa' : 'Pantalla completa'

  return (
    <section ref={rootRef} aria-label={label} aria-roledescription="álbum" className={`flip-album ${fullscreen ? 'is-fullscreen' : ''} ${mode === 'simulated' ? 'is-simulated' : ''}`}>
      <div className="flip-album__toolbar">
        <p className="flip-album__hint">
          <span aria-hidden className="flip-album__hint-dot" />
          Haz clic en una hoja para abrirla
        </p>
        <div className="flip-album__actions">
          <button type="button" className="flip-album__btn" onClick={() => go(0)} disabled={opened === 0} aria-label="Cerrar álbum: cerrar todas las hojas">
            <Icon d={icons.book} />
            Cerrar álbum
          </button>
          <button ref={fsButtonRef} type="button" className="flip-album__btn flip-album__btn--primary" onClick={() => (fullscreen ? exit() : void enter())} aria-label={`${fsLabel} del álbum`}>
            <Icon d={fullscreen ? icons.collapse : icons.expand} />
            {fsLabel}
          </button>
        </div>
      </div>

      <div className="flip-album__stage">
        <p aria-hidden className="flip-album__bg-type">
          <span>{words[0]}</span>
          <span>{words[1]}</span>
        </p>
        <div
          className={`galeria-book-3d ${opened > 0 ? 'book-open' : ''}`}
          style={{ '--total': total, '--last': last } as CSSProperties}
        >
          {sheets.map((s, i) => {
            const isOpen = i < opened
            const reachable = i === opened || i === opened - 1
            const visible = isOpen ? s.back : s.front
            const page = isOpen ? i * 2 + 2 : i * 2 + 1
            return (
              <div
                key={i}
                ref={(el) => {
                  sheetRefs.current[i] = el
                }}
                data-sheet={i}
                role="button"
                tabIndex={reachable ? 0 : -1}
                aria-hidden={reachable ? undefined : true}
                aria-describedby={reachable ? helpId : undefined}
                aria-label={`${isOpen ? 'Cerrar' : 'Abrir'} hoja ${i + 1} de ${total}. Página ${page}: ${visible ? visible.alt : 'en blanco'}`}
                className={`galeria-book-3d__item ${isOpen ? 'is-open' : ''}`}
                style={{ '--i': i } as CSSProperties}
                onClick={() => toggle(i)}
                onKeyDown={(e) => onSheetKey(e, i)}
              >
                {face(s.front, 'front', i)}
                {face(s.back, 'back', i)}
              </div>
            )
          })}
        </div>
      </div>

      <p id={helpId} className="flip-album__live">
        Usa Enter o Espacio para abrir o cerrar una hoja, y las flechas izquierda y derecha para pasar de hoja.
      </p>
      <p className="flip-album__live" aria-live="polite" aria-atomic="true">
        {status}
      </p>

      {fullscreen && (
        <div className="flip-album__bar">
          <button type="button" className="flip-album__btn" onClick={() => go(0)} disabled={opened === 0} aria-label="Cerrar álbum: cerrar todas las hojas">
            <Icon d={icons.book} />
            <span className="flip-album__btn-label--optional">Cerrar álbum</span>
          </button>
          <div className="flip-album__bar-group">
            <button type="button" className="flip-album__btn flip-album__btn--icon" onClick={() => go(opened - 1)} disabled={opened === 0} aria-label="Hoja anterior">
              <Icon d={icons.prev} />
            </button>
            <span className="flip-album__counter" aria-hidden>
              {opened} / {total}
            </span>
            <button type="button" className="flip-album__btn flip-album__btn--icon" onClick={() => go(opened + 1)} disabled={opened === total} aria-label="Hoja siguiente">
              <Icon d={icons.next} />
            </button>
          </div>
          <button ref={exitButtonRef} type="button" className="flip-album__btn flip-album__btn--primary" onClick={exit} aria-label="Salir de pantalla completa">
            <Icon d={mode === 'simulated' ? icons.close : icons.collapse} />
            <span className="flip-album__btn-label--optional">Salir de pantalla completa</span>
          </button>
        </div>
      )}

      {fullscreen && rotateHint && (
        <p className="flip-album__toast" role="status">
          <Icon d={icons.rotate} />
          Gira tu dispositivo para ver mejor el álbum
        </p>
      )}
    </section>
  )
}
