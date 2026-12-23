import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react'

/**
 * Desktop-only cursor companion: a small ring (the symbol) that trails the
 * pointer and opens over interactive elements; elements with
 * data-cursor="Label" show a labelled orange disc. The native cursor stays.
 */
export default function Cursor() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40 })
  const sy = useSpring(y, { stiffness: 500, damping: 40 })
  const rx = useSpring(x, { stiffness: 220, damping: 26 })
  const ry = useSpring(y, { stiffness: 220, damping: 26 })
  const [label, setLabel] = useState<string | null>(null)
  const [hover, setHover] = useState(false)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduce) return
    setEnabled(true)
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      x.set(e.clientX)
      y.set(e.clientY)
      const t = e.target as HTMLElement | null
      const labelled = t?.closest<HTMLElement>('[data-cursor]')
      setLabel(labelled ? (labelled.dataset.cursor ?? null) : null)
      setHover(Boolean(t?.closest('a, button, [role="button"], input, [tabindex="0"]')))
    }
    const leave = () => {
      x.set(-100)
      y.set(-100)
    }
    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [x, y])

  if (!enabled) return null

  return (
    <>
      <motion.div aria-hidden className="pointer-events-none fixed top-0 left-0 z-[95]" style={{ x: rx, y: ry }}>
        <motion.span
          className="-mt-4 -ml-4 block size-8 rounded-full border-[1.5px] border-primary mix-blend-normal"
          animate={{ scale: label ? 0 : hover ? 1.8 : 1, opacity: label ? 0 : hover ? 0.9 : 0.55 }}
          transition={{ type: 'spring', stiffness: 300, damping: 24 }}
        />
      </motion.div>
      <motion.div aria-hidden className="pointer-events-none fixed top-0 left-0 z-[96]" style={{ x: sx, y: sy }}>
        <AnimatePresence>
          {label && (
            <motion.div
              key="c"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 400, damping: 28 }}
              className="-mt-12 -ml-12 flex size-24 items-center justify-center rounded-full bg-primary text-sm font-bold text-background shadow-[0_12px_30px_-8px_rgba(245,71,3,0.6)]"
            >
              {label}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  )
}
