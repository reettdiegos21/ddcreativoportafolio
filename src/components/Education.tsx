import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { education, interests, languages, profile, shape } from '../data/profile'
import { scrollToSection } from '../lib/smooth-scroll'
import { Check, Frame, PillLink, SectionHeading } from './ui'

function InfoCard({
  title,
  subtitle,
  big,
  bigLabel,
  action,
  items,
  delay,
}: {
  title: string
  subtitle: string
  big: string
  bigLabel: string
  action: ReactNode
  items: { label: string; meta?: string }[]
  delay: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <Frame className="h-full" innerClassName="flex flex-col gap-6 p-7 md:p-10">
        <div className="flex flex-col gap-2">
          <h3 className="text-2xl font-bold tracking-tight">{title}</h3>
          <p className="text-sm text-muted">{subtitle}</p>
        </div>
        <p className="flex items-baseline gap-2">
          <span className="text-[56px] leading-none font-extrabold tracking-tight text-primary">{big}</span>
          <span className="text-base font-medium text-muted">/ {bigLabel}</span>
        </p>
        {action}
        <ul className="flex flex-col gap-4 border-t border-foreground/10 pt-6">
          {items.map((it) => (
            <li key={it.label} className="flex items-start gap-3">
              <Check className="mt-0.5 shrink-0 text-primary" />
              <span className="flex flex-1 flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                <span className="text-base font-medium">{it.label}</span>
                {it.meta && <span className="text-sm font-semibold text-muted tabular-nums">{it.meta}</span>}
              </span>
            </li>
          ))}
        </ul>
      </Frame>
    </motion.div>
  )
}

export default function Education() {
  const lang = languages[0]
  return (
    <section id="formacion" className="relative px-4 py-24 md:px-6 md:py-32">
      <div className="mx-auto max-w-[1248px]">
        <SectionHeading eyebrow="Preparación académica">Formación</SectionHeading>
        <div className="mt-12 grid gap-3 md:mt-16 md:gap-6 lg:grid-cols-2">
          <InfoCard
            delay={0}
            title="Educación"
            subtitle={profile.title}
            big={String(education.length).padStart(2, '0')}
            bigLabel="instituciones"
            action={
              <PillLink href={profile.cvUrl} target="_blank" rel="noopener" className="w-full">
                Ver mi CV
              </PillLink>
            }
            items={education.map((e) => ({ label: e.school, meta: e.period }))}
          />
          <InfoCard
            delay={0.1}
            title="Idiomas e intereses"
            subtitle="Lo que complementa mi perfil creativo"
            big={lang.level}
            bigLabel={`${lang.name}`}
            action={
              <PillLink href={`mailto:${profile.email}`} variant="light" className="w-full">
                Escríbeme
              </PillLink>
            }
            items={interests.map((i) => ({ label: i }))}
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-3 md:mt-6"
        >
          <Frame innerClassName="relative flex flex-col items-start gap-6 overflow-hidden p-7 md:flex-row md:items-center md:justify-between md:p-10">
            <img aria-hidden src={shape('heart-orange')} alt="" className="pointer-events-none absolute -right-6 -bottom-10 w-[140px] opacity-90 md:static md:order-first md:w-[88px]" />
            <div className="relative flex flex-1 flex-col gap-2">
              <h3 className="text-2xl font-bold tracking-tight">¿Tienes un proyecto en mente?</h3>
              <p className="max-w-[520px] text-base text-muted">Escríbeme y conversemos sobre branding, piezas para campañas o landing pages.</p>
            </div>
            <button
              onClick={() => scrollToSection('contacto')}
              className="relative rounded-full bg-primary px-7 py-4 text-[15px] font-semibold text-background transition-colors duration-300 hover:bg-foreground"
            >
              Contáctame
            </button>
          </Frame>
        </motion.div>
      </div>
    </section>
  )
}
