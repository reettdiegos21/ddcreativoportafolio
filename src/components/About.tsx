import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { aboutCards, profile } from '../data/profile'
import OrbitGlow from './OrbitGlow'
import Cta from './Cta'

const ease = [0.22, 1, 0.36, 1] as const

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1])
  return (
    <motion.span style={{ opacity }} className="inline-block pr-[0.25em]">
      {word}
    </motion.span>
  )
}

/** The statement lights up word by word, at the pace of reading. */
function Statement({ text }: { text: string }) {
  const ref = useRef<HTMLHeadingElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] })
  const words = text.split(' ')
  return (
    <h2 ref={ref} className="max-w-[1100px] text-[clamp(34px,5.2vw,84px)] leading-[1.04] font-semibold tracking-[-0.055em]">
      {reduced
        ? text
        : words.map((w, i) => <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />)}
    </h2>
  )
}

/** An orbit that links the three chapters; a point travels along it with scroll. */
function OrbitLine() {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 90%', 'end 40%'] })
  const draw = useTransform(scrollYProgress, [0, 1], [0, 1])
  const d = 'M 20 70 C 260 -10, 740 -10, 980 70'
  return (
    <div ref={ref} className="hidden md:block" aria-hidden>
    <svg viewBox="0 0 1000 90" className="w-full overflow-visible">
      <path d={d} fill="none" stroke="rgb(27 27 27 / 0.12)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      <motion.path
        d={d}
        fill="none"
        stroke="var(--primary)"
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
        style={{ pathLength: reduced ? 1 : draw }}
      />
      {[20, 500, 980].map((x, i) => (
        <circle key={x} cx={x} cy={i === 1 ? 10 : 70} r="5" fill="var(--background)" stroke="var(--foreground)" strokeWidth="1.5" />
      ))}
    </svg>
    </div>
  )
}

export default function About() {
  return (
    <section id="sobre-mi" data-tone="light" className="relative overflow-hidden bg-background px-5 pt-16 pb-28 text-foreground md:px-10 md:pt-24 md:pb-36">
      <OrbitGlow from={-70} to={10} strength={0.14} />
      <div className="relative mx-auto max-w-[1248px]">
        <div className="flex items-baseline justify-between gap-6">
          <p className="kicker text-primary">Sobre mí · Perfil profesional</p>
          <p className="hidden text-xs text-muted md:block">01 — Punto de partida</p>
        </div>

        <div className="mt-10 md:mt-14">
          <Statement text="Diseñador gráfico especializado en ejecución visual, campañas digitales y coherencia de marca." />
        </div>

        <div className="mt-16 md:mt-24">
          <OrbitLine />
          <ol className="mt-6 grid gap-12 md:grid-cols-3 md:gap-10">
            {aboutCards.map((card, i) => (
              <motion.li
                key={card.eyebrow}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.8, delay: i * 0.12, ease }}
                className="flex flex-col gap-4 border-t border-foreground/12 pt-6 md:border-t-0 md:pt-0"
              >
                <span className="flex items-center gap-3">
                  <span className="text-sm font-semibold text-primary tabular-nums">0{i + 1}</span>
                  <span className="kicker text-foreground/60">{card.eyebrow}</span>
                </span>
                <h3 className="text-[24px] leading-[1.15] font-semibold tracking-[-0.03em] md:text-[28px]">{card.title}</h3>
                <p className="text-base leading-[1.7] text-muted">{card.body}</p>
              </motion.li>
            ))}
          </ol>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease }}
          className="mt-16 flex flex-col items-start gap-6 border-t border-foreground/12 pt-10 md:flex-row md:items-center md:justify-between"
        >
          <p className="max-w-[520px] text-lg font-light text-foreground/80">
            {profile.role} · {profile.location}. La exploración también necesita claridad.
          </p>
          <Cta variant="ink" href={profile.cvUrl} target="_blank">
            Ver mi CV
          </Cta>
        </motion.div>
      </div>
    </section>
  )
}
