import { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react'
import { heroSpecialties, profile } from '../data/profile'
import { brand, eclipse, orbPresets } from '../lib/brand'
import { useIntroActive } from '../lib/intro'
import { scrollToSection } from '../lib/smooth-scroll'
import Orb from './Orb/Orb'
import Cta from './Cta'

const ease = [0.22, 1, 0.36, 1] as const

function SpecialtyTicker() {
  const [i, setI] = useState(0)
  const reduced = useReducedMotion()
  useEffect(() => {
    if (reduced) return
    const t = setInterval(() => setI((v) => (v + 1) % heroSpecialties.length), 2200)
    return () => clearInterval(t)
  }, [reduced])
  return (
    <div className="relative h-8 overflow-hidden md:h-9" aria-live="polite">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.p
          key={i}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.55, ease }}
          className="text-center text-lg font-light text-background/70 md:text-2xl"
        >
          {heroSpecialties[i]}
        </motion.p>
      </AnimatePresence>
    </div>
  )
}

/** Circular "scroll" badge: rotating text around a chrome ring. */
function ScrollBadge() {
  const text = '✦ DESLIZA HACIA ABAJO ✦ Y CONÓCEME MEJOR '
  return (
    <button
      onClick={() => scrollToSection('sobre-mi')}
      className="group absolute right-6 bottom-8 z-30 hidden size-[124px] items-center justify-center rounded-full lg:right-12 lg:flex"
      aria-label="Desliza hacia abajo y conóceme mejor"
    >
      <svg viewBox="0 0 120 120" className="spin-slow absolute inset-0" aria-hidden>
        <defs>
          <path id="circle-path" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
        </defs>
        <text className="fill-background/80 text-[10.4px] font-semibold tracking-[0.12em]">
          <textPath href="#circle-path">{text}</textPath>
        </text>
      </svg>
      <span
        aria-hidden
        className="chrome absolute size-[58px] rounded-full [mask:radial-gradient(transparent_55%,#000_56%)] transition-transform duration-500 group-hover:rotate-[60deg]"
      />
      <span className="relative flex size-9 items-center justify-center rounded-full bg-primary text-background transition-transform duration-300 group-hover:translate-y-1">
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden>
          <path d="M8 3v10M3.5 8.5L8 13l4.5-4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </button>
  )
}

function useParallax(mx: MotionValue<number>, my: MotionValue<number>, depth: number) {
  const x = useTransform(mx, (v) => v * 30 * depth)
  const y = useTransform(my, (v) => v * 22 * depth)
  return { x, y }
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const introActive = useIntroActive()
  const reduced = useReducedMotion()
  const show = !introActive
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  // The eclipse "moves" as you leave: the disc slides and the corona widens.
  const discX = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const coronaScale = useTransform(scrollYProgress, [0, 1], [1, 1.18])
  const stageOpacity = useTransform(scrollYProgress, [0.55, 1], [1, 0.35])

  const mxRaw = useMotionValue(0)
  const myRaw = useMotionValue(0)
  const mx = useSpring(mxRaw, { stiffness: 60, damping: 20 })
  const my = useSpring(myRaw, { stiffness: 60, damping: 20 })
  const far = useParallax(mx, my, 0.5)
  const near = useParallax(mx, my, 1)

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || reduced) return
    mxRaw.set(e.clientX / window.innerWidth - 0.5)
    myRaw.set(e.clientY / window.innerHeight - 0.5)
  }


  return (
    <section
      id="inicio"
      ref={ref}
      data-tone="dark"
      onPointerMove={onMove}
      className="grain relative flex min-h-[820px] flex-col items-center overflow-hidden bg-void pt-32 pb-16 text-background md:min-h-[900px] md:pt-40 lg:h-screen lg:max-h-[1100px] lg:min-h-[880px]"
    >
      {/* Ambient ember light from below the horizon */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-[-30%] h-[70%] bg-[radial-gradient(ellipse_at_50%_100%,rgba(122,35,0,0.55),transparent_65%)]"
      />

      {/* Greeting */}
      <motion.div
        className="relative z-20 flex flex-col items-center gap-2 px-6"
        initial={{ opacity: 0, y: 30 }}
        animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.9, ease, delay: 0.15 }}
      >
        <p className="kicker mb-2 flex items-center gap-2 text-glow">
          <span aria-hidden className="size-1.5 rounded-full bg-primary shadow-[0_0_12px_var(--primary)]" />
          Beyond the circle
        </p>
        <h1 className="text-center text-[40px] leading-[1.05] font-semibold tracking-tight [text-shadow:0_2px_30px_rgba(15,14,13,0.85)] md:text-[64px]">
          Hola, soy <em className="font-extrabold italic">{profile.firstName}</em>
          <span className="text-primary">!</span>
          <span className="sr-only">
            {' '}
            {profile.name}, {profile.role}. {profile.title}.
          </span>
        </h1>
        <SpecialtyTicker />
      </motion.div>

      {/* Stage: corona + wordmark + eclipse disc with portrait */}
      <motion.div style={{ opacity: stageOpacity }} className="relative mt-4 flex w-full flex-1 items-center justify-center md:mt-6">
        <motion.div
          aria-hidden
          style={{ ...far, scale: coronaScale }}
          className="pointer-events-none absolute top-1/2 left-1/2 aspect-square w-[min(118vw,860px)] -translate-x-1/2 -translate-y-1/2"
        >
          <motion.div
            className="size-full"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={show ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.7 }}
            transition={{ duration: 1.4, ease, delay: 0.2 }}
          >
            <Orb {...orbPresets.dark} backgroundColor={eclipse.void} size={0.92} glow={1.2} speed={0.7} intro={false} />
          </motion.div>
        </motion.div>

        {/* Thin orbit at the brand angle, crossing the composition */}
        <svg aria-hidden viewBox="0 0 1000 400" className="pointer-events-none absolute top-1/2 left-1/2 w-[140%] max-w-[1500px] -translate-x-1/2 -translate-y-1/2">
          <ellipse
            cx="500"
            cy="200"
            rx="480"
            ry="120"
            fill="none"
            stroke="rgb(251 250 248 / 0.12)"
            strokeWidth="1"
            transform={`rotate(${-brand.orbitAngle} 500 200)`}
          />
        </svg>

        {/* The eclipse disc: the circle you are inside; letters pass behind it */}
        <motion.div
          style={{ x: discX }}
          className="relative z-10"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={show ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85 }}
          transition={{ duration: 1.1, ease, delay: 0.35 }}
        >
          <motion.div
            style={near}
            className="relative size-[min(56vw,250px)] overflow-hidden rounded-full bg-void shadow-[0_0_0_1px_rgba(251,250,248,0.08),0_30px_80px_-20px_rgba(0,0,0,0.9)] md:size-[340px] lg:size-[380px]"
          >
            <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_50%_110%,rgba(245,71,3,0.35),transparent_60%)]" />
            <img
              src={profile.photo}
              alt={`Retrato de ${profile.name}`}
              className="absolute bottom-0 left-1/2 w-[96%] max-w-none -translate-x-1/2 grayscale-[0.15]"
              fetchPriority="high"
            />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Credential + CTA */}
      <motion.div
        className="relative z-20 mt-6 flex flex-col items-center gap-6 px-6 md:mt-8"
        initial={{ opacity: 0, y: 30 }}
        animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.9, ease, delay: 0.55 }}
      >
        <div className="flex items-center gap-3 rounded-full bg-background/[0.06] py-1 pr-4 pl-1 ring-1 ring-background/10 backdrop-blur">
          <img src={profile.logo} alt="" className="size-9 rounded-full" />
          <p className="text-sm font-medium text-background/70 md:text-base">{profile.title}</p>
        </div>
        <Cta size="lg" onClick={() => scrollToSection('contacto')}>
          ¡Trabajemos juntos!
        </Cta>
      </motion.div>

      <ScrollBadge />
    </section>
  )
}
