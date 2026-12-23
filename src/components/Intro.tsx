import { useEffect, useRef, useState } from 'react'
import { animate, motion, useMotionTemplate, useMotionValue, useReducedMotion, useTransform } from 'motion/react'
import Orb from './Orb/Orb'
import Cta from './Cta'
import { eclipse, orbPresets } from '../lib/brand'
import { finishIntro, useIntroActive } from '../lib/intro'
import { lockScroll, unlockScroll } from '../lib/smooth-scroll'

const ease = [0.22, 1, 0.36, 1] as const

/**
 * "Ignition": a point lights up and draws its orbit; entering opens a
 * circular hole that grows from the centre and reveals the site behind it.
 */
export default function Intro() {
  const active = useIntroActive()
  return active ? <IntroScreen /> : null
}

function IntroScreen() {
  const reduced = useReducedMotion()
  const [leaving, setLeaving] = useState(false)
  const radius = useMotionValue(0)
  const fade = useMotionValue(1)
  const mask = useMotionTemplate`radial-gradient(circle at 50% 50%, transparent ${radius}px, #000 ${useTransform(radius, (r) => r + 1)}px)`
  const ringSize = useTransform(radius, (r) => r * 2)
  const ringOpacity = useTransform(radius, [0, 60, 900], [0, 1, 0])
  const dialogRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    lockScroll()
    return () => unlockScroll()
  }, [])

  const skip = () => {
    if (leaving) return
    setLeaving(true)
    animate(fade, 0, { duration: reduced ? 0.15 : 0.35, ease, onComplete: finishIntro })
    window.setTimeout(finishIntro, 700)
  }

  const enter = () => {
    if (leaving) return
    setLeaving(true)
    if (reduced) {
      animate(fade, 0, { duration: 0.2, onComplete: finishIntro })
      window.setTimeout(finishIntro, 500)
      return
    }
    const diagonal = Math.hypot(window.innerWidth, window.innerHeight) / 2 + 40
    animate(radius, diagonal, { duration: 1.1, ease: [0.65, 0, 0.35, 1], onComplete: finishIntro })
    // Safety net: never leave an invisible overlay blocking the page.
    window.setTimeout(finishIntro, 1600)
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') skip()
      if (e.key === 'Tab' && dialogRef.current) {
        const items = dialogRef.current.querySelectorAll<HTMLElement>('button, a[href]')
        if (!items.length) return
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
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <>
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="intro-title"
      className="grain fixed inset-0 z-[90] flex flex-col items-center justify-center overflow-hidden bg-void text-background"
      style={{ opacity: fade, maskImage: mask, WebkitMaskImage: mask }}
    >
      <button
        onClick={skip}
        className="absolute top-5 right-5 z-10 rounded-full px-4 py-2.5 text-sm font-medium text-background/70 transition-colors hover:text-glow md:top-8 md:right-8"
      >
        Omitir introducción
      </button>

      <div className="relative size-[min(92vw,100dvh,620px)] shrink-0 [container-type:inline-size]">
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          animate={leaving ? { scale: reduced ? 1 : 1.25, opacity: 0 } : { scale: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease }}
        >
          <Orb {...orbPresets.dark} backgroundColor={eclipse.void} size={0.9} glow={1.3} />
        </motion.div>

        <motion.div
          className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-[4.5cqw] text-center"
          initial={{ opacity: 0, y: reduced ? 0 : 16 }}
          animate={leaving ? { opacity: 0, y: reduced ? 0 : -10 } : { opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0.15 : 0.8, ease, delay: leaving || reduced ? 0 : 0.6 }}
        >
          <p id="intro-title" lang="en" className="text-[5.6cqw] leading-tight font-light tracking-[-0.03em]">
            Every idea begins <span className="block">somewhere.</span>
          </p>
          <Cta
            size="lg"
            className="min-h-11 px-[6cqw] py-[2.9cqw] text-[clamp(14px,3cqw,18px)]"
            onClick={enter}
            autoFocus
          >
            Entrar
          </Cta>
          <p className="kicker absolute top-[93%] text-glow">Diego Díaz · Portafolio</p>
        </motion.div>
      </div>

    </motion.div>
    {/* The edge of the opening circle: you enter through the ring */}
    <motion.span
      aria-hidden
      className="pointer-events-none fixed top-1/2 left-1/2 z-[91] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-primary shadow-[0_0_40px_6px_rgba(245,71,3,0.55)]"
      style={{ width: ringSize, height: ringSize, opacity: ringOpacity }}
    />
    </>
  )
}
