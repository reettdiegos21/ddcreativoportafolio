import { motion, useReducedMotion } from 'motion/react'
import { certificates } from '../data/profile'
import { brand } from '../lib/brand'

const ease = [0.22, 1, 0.36, 1] as const
const R = 34

/** Each finished course is a closed circle: the ring draws to 360° and turns orange. */
function CycleRing({ delay }: { delay: number }) {
  const reduced = useReducedMotion()
  return (
    <svg viewBox="0 0 88 88" className="size-[72px] shrink-0 -rotate-90 transition-transform duration-500 group-hover:scale-110 md:size-[88px]" aria-hidden>
      <circle cx="44" cy="44" r={R} fill="none" stroke="rgb(27 27 27 / 0.08)" strokeWidth={R * brand.ringStroke} />
      <motion.circle
        cx="44"
        cy="44"
        r={R}
        fill="none"
        strokeWidth={R * brand.ringStroke}
        strokeLinecap="round"
        initial={reduced ? false : { pathLength: 0, stroke: brand.colors.foreground }}
        whileInView={{ pathLength: 1, stroke: [brand.colors.foreground, brand.colors.foreground, brand.colors.primary] }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ pathLength: { duration: 1.3, delay, ease }, stroke: { duration: 1.6, delay, times: [0, 0.8, 1] } }}
        style={reduced ? { stroke: brand.colors.primary } : undefined}
      />
    </svg>
  )
}

export default function Certificates() {
  return (
    <section aria-labelledby="ciclos-title" data-tone="light" className="relative bg-background px-5 pb-28 text-foreground md:px-10 md:pb-36">
      <div className="mx-auto max-w-[1248px] border-t border-foreground/12 pt-16 md:pt-20">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="kicker text-primary">Certificados Platzi · Aprendizaje continuo</p>
            <h2 id="ciclos-title" className="mt-4 text-[clamp(34px,4.6vw,64px)] leading-[1.02] font-semibold tracking-[-0.05em]">
              Ciclos completados.
            </h2>
          </div>
          <p className="max-w-[360px] text-base text-muted">Cada curso terminado es un círculo cerrado. {certificates.length} ciclos de formación complementaria.</p>
        </div>

        <ol className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((c, i) => (
            <motion.li
              key={c.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.1, ease }}
              className="group flex items-center gap-6"
            >
              <CycleRing delay={0.15 + (i % 3) * 0.15} />
              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-muted tabular-nums">
                  {String(i + 1).padStart(2, '0')} · {c.area}
                </span>
                <span className="text-lg leading-snug font-semibold tracking-[-0.02em]">{c.name}</span>
                <span className="text-sm text-muted">Platzi</span>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
