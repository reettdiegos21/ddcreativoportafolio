import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'

/**
 * The single orange light source of the site. Inside day sections it travels
 * along an orbit as you scroll: a warm, barely perceptible sun on the paper.
 */
export default function OrbitGlow({ from = -40, to = 60, strength = 0.18 }: { from?: number; to?: number; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const angle = useTransform(scrollYProgress, [0, 1], [from, to])
  const x = useTransform(angle, (a) => `${50 + Math.cos((a * Math.PI) / 180) * 38}%`)
  const y = useTransform(angle, (a) => `${45 + Math.sin((a * Math.PI) / 180) * 30}%`)

  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute size-[min(90vw,900px)] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          left: reduced ? '80%' : x,
          top: reduced ? '20%' : y,
          background: `radial-gradient(circle, rgba(245,71,3,${strength}) 0%, rgba(255,138,76,${strength * 0.45}) 35%, transparent 68%)`,
        }}
      />
    </div>
  )
}
