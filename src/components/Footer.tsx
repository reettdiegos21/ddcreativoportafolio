import { useRef, useState } from 'react'
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { profile } from '../data/profile'
import { openGame } from '../lib/game'
import { href } from '../lib/router'
import { scrollToSection } from '../lib/smooth-scroll'
import { Arrow } from './ui'
import Cta from './Cta'

const linkCls = 'inline-flex items-center gap-1.5 text-base text-background/65 transition-colors hover:text-glow'

function Col({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-4">
      <h3 className="kicker text-background/40">{title}</h3>
      <ul className="flex flex-col gap-3">{children}</ul>
    </div>
  )
}

/** "Corona": the journey's ring closes; at 360° the diamond-ring flash appears. */
function ClosingRing() {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 95%', 'center 55%'] })
  const draw = useTransform(scrollYProgress, [0, 1], [0, 1])
  const [closed, setClosed] = useState(Boolean(reduced))
  useMotionValueEvent(draw, 'change', (v) => setClosed(v > 0.985))

  return (
    <div ref={ref} className="relative mx-auto aspect-square w-[min(72vw,380px)]">
      <svg viewBox="0 0 400 400" className="size-full -rotate-90 drop-shadow-[0_0_14px_rgba(245,71,3,0.45)]" aria-hidden>
        <circle cx="200" cy="200" r="170" fill="none" stroke="rgb(251 250 248 / 0.08)" strokeWidth="8" />
        <motion.circle cx="200" cy="200" r="170" fill="none" stroke="#ece7df" strokeWidth="8" strokeLinecap="round" style={{ pathLength: reduced ? 1 : draw }} />
      </svg>
      <img src={profile.logo} alt="" className="absolute inset-0 m-auto w-[26%] rounded-full" />
      <motion.span
        aria-hidden
        className="absolute top-[7.5%] left-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#fff5e8]"
        initial={false}
        animate={closed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.3 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{ boxShadow: '0 0 14px 6px #fff4dc, 0 0 40px 18px rgba(245,71,3,0.7), 0 0 110px 34px rgba(245,71,3,0.35)' }}
      />
    </div>
  )
}

export default function Footer({ isHome }: { isHome: boolean }) {
  const year = new Date().getFullYear()

  return (
    <footer id="contacto" data-tone="dark" className="grain relative overflow-hidden bg-void text-background">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[60%] bg-[radial-gradient(ellipse_at_50%_55%,rgba(122,35,0,0.32),transparent_60%)]" />

      <div className="relative z-10 mx-auto flex max-w-[1248px] flex-col items-center px-6 pt-24 text-center md:px-10 md:pt-32">
        <p className="kicker text-background/50">Contacto · Cierre del recorrido</p>
        <div className="mt-12">
          <ClosingRing />
        </div>
        <h2 lang="en" className="mt-10 text-[clamp(36px,6vw,88px)] leading-[1.05] font-light tracking-[-0.06em]">
          Every journey
          <br />
          completes a <span className="font-semibold text-glow">circle.</span>
        </h2>
        <p className="mt-6 max-w-[460px] text-base text-background/60">
          Contáctame. {profile.role} · {profile.location}.
        </p>
        <a href={`mailto:${profile.email}`} className="mt-6 text-xl font-bold break-all transition-colors hover:text-glow md:text-2xl">
          {isHome ? 'ddcreativo96@outlook.com' : profile.email}
        </a>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Cta href={`mailto:${profile.email}?subject=${encodeURIComponent('Hola Diego, me interesa trabajar contigo')}`}>Enviar un correo</Cta>
          <Cta variant="onDark" arrow={false} onClick={() => scrollToSection('inicio')}>
            Volver al inicio
          </Cta>
        </div>
      </div>

      <div className="relative z-10 mx-auto mt-24 grid max-w-[1248px] gap-12 border-t border-background/10 px-6 pt-12 pb-10 sm:grid-cols-2 md:px-10 lg:grid-cols-4">
        <div className="flex flex-col gap-3">
          <img src={profile.logo} alt={`Logotipo de ${profile.name}`} className="size-14 rounded-full" />
          <p className="text-lg font-semibold">{profile.name}</p>
          <p className="text-sm text-background/50">{profile.title}</p>
        </div>
        <Col title="Recorrido">
          {[
            ['inicio', 'Inicio'],
            ['sobre-mi', 'Sobre mí'],
            ['trayectoria', 'Trayectoria'],
            ['proyectos', 'Proyectos'],
          ].map(([id, label]) => (
            <li key={id}>
              <button onClick={() => scrollToSection(id)} className={linkCls}>
                {label}
              </button>
            </li>
          ))}
          <li>
            <a href={profile.cvUrl} target="_blank" rel="noopener" className={linkCls}>
              Ver mi CV <Arrow size={14} />
            </a>
          </li>
        </Col>
        <Col title="Social">
          <li>
            <a href={profile.behance} target="_blank" rel="noopener noreferrer" className={linkCls}>
              Behance <Arrow size={14} />
            </a>
          </li>
          <li>
            <a href={`mailto:${profile.email}`} className={linkCls}>
              Correo <Arrow size={14} />
            </a>
          </li>
          <li>
            <button onClick={openGame} className={linkCls}>
              <span lang="en">Protect the Idea</span>
            </button>
          </li>
        </Col>
        <Col title="Legal">
          <li>
            <a href={href('/privacidad')} className={linkCls}>
              Aviso de privacidad
            </a>
          </li>
          <li>
            <a href={href('/404')} className={linkCls}>
              Página 404
            </a>
          </li>
        </Col>
      </div>

      <div className="relative z-10 mx-auto flex max-w-[1248px] flex-col gap-2 border-t border-background/10 px-6 py-6 text-sm text-background/45 md:flex-row md:justify-between md:px-10">
        <p>
          © {year} {profile.name}. Todos los derechos reservados.
        </p>
        <p lang="en">Beyond the Circle</p>
      </div>

      <div className="relative select-none" aria-hidden>
        <p className="-mb-[2.4vw] text-center text-[12.6vw] leading-[0.8] font-black tracking-[-0.05em] whitespace-nowrap text-graphite">
          DIEGO DÍAZ<span className="text-primary">.</span>
        </p>
      </div>
    </footer>
  )
}
