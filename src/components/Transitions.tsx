import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'

/** Night → day: an ember horizon rises with scroll (works in both directions). */
export function Dawn() {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-22%', '12%'])
  const textY = useTransform(scrollYProgress, [0, 1], [60, -60])

  return (
    <div ref={ref} className="relative h-[78vh] min-h-[520px] overflow-hidden bg-background" aria-hidden>
      <motion.div
        className="absolute inset-x-0 -top-[30%] -bottom-[30%]"
        style={{
          y: reduced ? 0 : y,
          background:
            'linear-gradient(to bottom, var(--void) 8%, #2b1107 28%, var(--ember) 41%, var(--primary) 51%, var(--glow) 57%, #f2c7a8 66%, var(--background) 80%)',
        }}
      />
      {/* Tone hints for the floating navigation */}
      <div data-tone="dark" className="absolute inset-x-0 top-0 h-1/2" />
      <div data-tone="light" className="absolute inset-x-0 bottom-0 h-1/2" />
      <motion.p
        style={{ y: reduced ? 0 : textY }}
        className="pointer-events-none absolute inset-x-0 top-[38%] px-6 text-center text-[clamp(34px,6vw,84px)] leading-[1.02] font-semibold tracking-[-0.05em] text-background"
      >
        Entre la idea
        <br />y lo posible.
      </motion.p>
    </div>
  )
}

/** Day → night: an iris of darkness closes over the page and opens the dark chapter. */
export function Dusk() {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const scale = useTransform(scrollYProgress, [0.05, 0.75], [0.02, 1])
  const ringOpacity = useTransform(scrollYProgress, [0.05, 0.2, 0.7, 0.8], [0, 1, 1, 0])
  const titleOpacity = useTransform(scrollYProgress, [0.15, 0.45, 0.85, 1], [0, 1, 1, 0.4])

  if (reduced) {
    return (
      <div data-tone="dark" className="grain relative flex h-[40vh] items-center justify-center bg-void" aria-hidden>
        <p lang="en" className="text-[clamp(48px,10vw,150px)] font-black tracking-[-0.06em] text-background">
          Deep Field
        </p>
      </div>
    )
  }

  return (
    <div ref={ref} className="relative h-[160vh] bg-background" aria-hidden>
      <div data-tone="light" className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        <motion.div
          data-tone="dark"
          style={{ scale }}
          className="absolute aspect-square w-[160vmax] rounded-full bg-void will-change-transform"
        >
          <motion.span
            style={{ opacity: ringOpacity }}
            className="absolute inset-0 rounded-full shadow-[0_0_0_2px_var(--primary),0_0_60px_10px_rgba(245,71,3,0.45)]"
          />
        </motion.div>
        <motion.p
          lang="en"
          style={{ opacity: titleOpacity }}
          className="relative text-[clamp(56px,12vw,190px)] font-black tracking-[-0.065em] text-background mix-blend-difference"
        >
          Deep Field
        </motion.p>
      </div>
    </div>
  )
}
