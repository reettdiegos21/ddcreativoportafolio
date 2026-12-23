import Lenis from 'lenis'
import { useEffect } from 'react'

let lenis: Lenis | null = null
let locks = 0

/**
 * Freeze page scrolling while an overlay (intro, game, modal) owns the screen.
 * Reference-counted so nested overlays release correctly.
 */
export function lockScroll() {
  locks += 1
  lenis?.stop()
  document.documentElement.style.overflow = 'hidden'
}

export function unlockScroll() {
  locks = Math.max(0, locks - 1)
  if (locks > 0) return
  lenis?.start()
  document.documentElement.style.overflow = ''
}

export function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true })
    let frame = 0
    const raf = (time: number) => {
      lenis?.raf(time)
      frame = requestAnimationFrame(raf)
    }
    frame = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(frame)
      lenis?.destroy()
      lenis = null
    }
  }, [])
}

/** Scroll to a section id on the home page; navigates home first from inner pages. */
export function scrollToSection(id: string) {
  const el = document.getElementById(id)
  if (!el) {
    window.location.hash = '/'
    setTimeout(() => scrollToSection(id), 80)
    return
  }
  const offset = id === 'inicio' ? 0 : -24
  if (lenis) {
    // Coming from an inner page, Lenis may still hold the previous page's scroll limit.
    lenis.resize()
    lenis.scrollTo(id === 'inicio' ? 0 : el, { offset, duration: 1.2 })
  } else window.scrollTo({ top: id === 'inicio' ? 0 : el.getBoundingClientRect().top + window.scrollY + offset, behavior: 'smooth' })
}
