import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { education, experience, interests, languages, profile } from '../data/profile'
import { brand } from '../lib/brand'
import { scrollToSection } from '../lib/smooth-scroll'
import OrbitGlow from './OrbitGlow'
import Cta from './Cta'

const ease = [0.22, 1, 0.36, 1] as const

/** Past cycles are closed ink rings; the current one is an open orange ring. */
function Marker({ current = false }: { current?: boolean }) {
  const r = 9
  return (
    <svg viewBox="0 0 24 24" className="size-6 shrink-0 -rotate-90" aria-hidden>
      <circle cx="12" cy="12" r={r} fill="var(--background)" stroke="rgb(27 27 27 / 0.12)" strokeWidth={r * 0.34} />
      <circle
        cx="12"
        cy="12"
        r={r}
        fill="none"
        stroke={current ? brand.colors.primary : brand.colors.foreground}
        strokeWidth={r * 0.34}
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray={current ? '0.62 1' : '1 0'}
      />
    </svg>
  )
}

function Lane({ id, kicker, title, children }: { id: string; kicker: string; title: string; children: ReactNode }) {
  return (
    <div id={id} className="scroll-mt-24">
      <p className="kicker text-primary">{kicker}</p>
      <h3 className="mt-3 text-[28px] font-semibold tracking-[-0.04em] md:text-[34px]">{title}</h3>
      <div className="relative mt-10">
        <ol className="relative flex flex-col gap-14">{children}</ol>
      </div>
    </div>
  )
}

function Item({ children, current = false, delay = 0 }: { children: ReactNode; current?: boolean; delay?: number }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease }}
      className="relative flex gap-5 md:gap-7"
    >
      <div className="relative z-10 pt-1">
        <Marker current={current} />
      </div>
      <div className="min-w-0 flex-1">{children}</div>
    </motion.li>
  )
}

export default function Journey() {
  const lang = languages[0]
  return (
    <section id="trayectoria" data-tone="light" className="relative overflow-hidden bg-background px-5 py-24 text-foreground md:px-10 md:py-32">
      <OrbitGlow from={-30} to={50} strength={0.1} />
      <div className="relative mx-auto max-w-[1248px]">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="kicker text-primary">Experiencia y formación</p>
            <h2 className="mt-4 text-[clamp(40px,6vw,92px)] leading-[0.98] font-semibold tracking-[-0.06em]">Trayectoria.</h2>
          </div>
          <p className="max-w-[380px] text-base text-muted">Ciclos profesionales y académicos. El anillo abierto marca el recorrido que sigue en curso.</p>
        </div>

        <div className="mt-16 grid gap-20 lg:grid-cols-[1.35fr_1fr] lg:gap-24">
          <div className="relative">
            <Lane id="experiencia" kicker="Profesional" title="Experiencia">
              {experience.map((item, i) => (
                <Item key={item.company} current={i === 0} delay={i * 0.08}>
                  <p className="text-sm font-semibold text-primary">{item.period}</p>
                  <h4 className="mt-2 text-[22px] leading-tight font-semibold tracking-[-0.03em] md:text-[26px]">{item.role}</h4>
                  <p className="mt-1 text-base font-medium text-foreground/60">{item.company}</p>
                  <p className="mt-4 max-w-[580px] text-base leading-relaxed text-muted md:text-lg">{item.summary}</p>
                  <ul className="mt-5 flex max-w-[580px] flex-col gap-3">
                    {item.points.map((p, k) => (
                      <li key={p} className="flex gap-4 border-t border-foreground/10 pt-3 text-[15px] leading-relaxed">
                        <span className="mt-0.5 text-xs font-bold text-primary tabular-nums">{String(k + 1).padStart(2, '0')}</span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </Item>
              ))}
            </Lane>
          </div>

          <div className="relative flex flex-col gap-16">
            <div className="relative">
              <Lane id="formacion" kicker="Académica" title="Formación">
                {education.map((e, i) => (
                  <Item key={e.school} delay={i * 0.08}>
                    <p className="text-sm font-semibold text-primary tabular-nums">{e.period}</p>
                    <h4 className="mt-1 text-lg leading-snug font-semibold">{e.school}</h4>
                    {i === 0 && <p className="mt-1 text-sm text-muted">{profile.title}</p>}
                  </Item>
                ))}
              </Lane>
            </div>

            <div className="grid gap-10 border-t border-foreground/12 pt-10 sm:grid-cols-[auto_1fr]">
              <div>
                <p className="kicker text-foreground/60">Idioma</p>
                <p className="mt-3 flex items-baseline gap-2">
                  <span className="text-[56px] leading-none font-extrabold tracking-tight text-primary">{lang.level}</span>
                  <span className="text-base font-medium text-muted">/ {lang.name}</span>
                </p>
              </div>
              <div>
                <p className="kicker text-foreground/60">Intereses</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {interests.map((it) => (
                    <li key={it} className="rounded-full px-3.5 py-2 text-sm font-medium ring-1 ring-foreground/15">
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease }}
          className="mt-24 flex flex-col items-start gap-8 rounded-[32px] bg-foreground p-8 text-background md:flex-row md:items-center md:justify-between md:p-12"
        >
          <div>
            <h3 className="text-[28px] leading-tight font-semibold tracking-[-0.03em] md:text-[34px]">¿Tienes un proyecto en mente?</h3>
            <p className="mt-2 max-w-[520px] text-base text-background/65">Escríbeme y conversemos sobre branding, piezas para campañas o landing pages.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Cta onClick={() => scrollToSection('contacto')}>Contáctame</Cta>
            <Cta variant="onDark" href={profile.cvUrl} target="_blank">
              Ver mi CV
            </Cta>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
