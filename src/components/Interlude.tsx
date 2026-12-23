import { motion } from 'motion/react'
import { openGame } from '../lib/game'
import Symbol from './Symbol'
import Cta from './Cta'

const ease = [0.22, 1, 0.36, 1] as const

/** Optional, secondary: a short pause between the work and the closing. */
export default function Interlude() {
  return (
    <section aria-labelledby="interlude-title" data-tone="dark" className="grain relative bg-void px-5 pb-24 text-background md:px-10 md:pb-32">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.8, ease }}
        className="relative z-10 mx-auto flex max-w-[1248px] flex-col items-start gap-8 rounded-[32px] bg-graphite/50 p-8 ring-1 ring-background/10 md:flex-row md:items-center md:gap-12 md:p-12"
      >
        <Symbol className="w-[120px] shrink-0 text-background md:w-[160px]" />
        <div className="flex-1">
          <p className="kicker text-glow">Interludio · Experiencia opcional</p>
          <h2 id="interlude-title" lang="en" className="mt-3 text-[clamp(30px,3.6vw,48px)] leading-tight font-semibold tracking-[-0.045em]">
            Protect the Idea
          </h2>
          <p className="mt-3 max-w-[520px] text-base text-background/60">¿Tienes un minuto? Protege la idea. Un juego breve para interactuar con el universo del portafolio.</p>
        </div>
        <Cta variant="onDark" onClick={openGame}>
          Jugar
        </Cta>
      </motion.div>
    </section>
  )
}
