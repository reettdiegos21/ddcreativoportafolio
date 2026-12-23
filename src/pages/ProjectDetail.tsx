import { useEffect, useState, type MouseEvent, type ReactNode } from 'react'
import { motion } from 'motion/react'
import { projects, tools, type Project } from '../data/profile'
import { href } from '../lib/router'
import { scrollToSection } from '../lib/smooth-scroll'
import Cta from '../components/Cta'
import ToolLogo from '../components/ToolLogo'
import FlipAlbum from '../components/FlipAlbum/FlipAlbum'
import Gallery from '../components/Gallery/Gallery'
import { ProjectCover, PendingBlock } from '../components/ProjectParts'
import NotFound from './NotFound'

const ease = [0.22, 1, 0.36, 1] as const

/** Back to the Projects section of the landing (real link, smooth scroll when JS runs). */
const backToProjects = (e: MouseEvent) => {
  e.preventDefault()
  scrollToSection('proyectos')
}

function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.8, ease, delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

function Header({ project }: { project: Project }) {
  return (
    <header>
      <a
        href={href('/')}
        onClick={backToProjects}
        className="group inline-flex items-center gap-2 rounded-full text-sm font-medium text-background/60 transition-colors hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-void"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden className="transition-transform group-hover:-translate-x-1">
          <path d="M13 8H3m4-4L3 8l4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Proyectos
      </a>
      <p className="kicker mt-10 text-glow">
        {project.category ?? 'Proyecto'}
        {project.period ? ` · ${project.period}` : ''}
      </p>
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease }}
        className="mt-4 max-w-[1000px] text-[clamp(44px,8vw,104px)] leading-[0.98] font-black tracking-[-0.06em]"
      >
        {project.title}
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease, delay: 0.1 }}
        className="mt-6 max-w-[640px] text-lg leading-relaxed text-background/65 md:text-2xl"
      >
        {project.summary}
      </motion.p>
    </header>
  )
}

function SectionLabel({ n, children }: { n: string; children: ReactNode }) {
  return (
    <h2 className="flex items-baseline gap-4 text-[clamp(26px,3vw,40px)] leading-tight font-semibold tracking-[-0.04em]">
      <span className="kicker text-glow">{n}</span>
      {children}
    </h2>
  )
}

/** Back to Projects + next project: shared by every project page. */
function ProjectNav({ project }: { project: Project }) {
  const index = projects.findIndex((p) => p.slug === project.slug)
  const next = projects.length > 1 ? projects[(index + 1) % projects.length] : undefined
  return (
    <nav aria-label="Navegación entre proyectos" className="mt-24 grid gap-6 border-t border-background/10 pt-12 md:grid-cols-[auto_1fr] md:items-end md:gap-10">
      <Cta variant="onDark" href={href('/')} onClick={backToProjects} arrow={false}>
        Volver a proyectos
      </Cta>
      {next && (
        <a
          href={href(`/proyectos/${next.slug}`)}
          data-cursor="Siguiente"
          className="group block rounded-[20px] text-left md:text-right focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-void"
        >
          <span className="kicker text-background/50">Siguiente proyecto</span>
          <span className="mt-2 flex items-center gap-4 text-[clamp(30px,5vw,64px)] leading-none font-bold tracking-[-0.05em] transition-colors group-hover:text-glow group-focus-visible:text-glow md:justify-end">
            {next.title}
            <svg width="0.6em" height="0.6em" viewBox="0 0 16 16" fill="none" aria-hidden className="shrink-0 transition-transform duration-300 group-hover:translate-x-2">
              <path d="M3 8h10m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </a>
      )}
    </nav>
  )
}

function AlbumPage({ project }: { project: Project }) {
  return (
    <>
      <Header project={project} />
      <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease, delay: 0.2 }} className="mt-14">
        {project.album && project.album.length > 0 ? (
          <FlipAlbum images={project.album} label={`Álbum del portafolio ${project.title}`} words={['Diseño', 'Institucional']} />
        ) : (
          <PendingBlock title="Álbum próximamente" />
        )}
      </motion.div>
    </>
  )
}

function CasePage({ project }: { project: Project }) {
  const toolList = (project.tools ?? []).map((id) => tools.find((t) => t.id === id)).filter((t) => t !== undefined)
  return (
    <>
      <Header project={project} />
      <motion.div
        initial={{ opacity: 0, clipPath: 'circle(0% at 50% 50%)' }}
        animate={{ opacity: 1, clipPath: 'circle(75% at 50% 50%)' }}
        transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1], delay: 0.2 }}
        className="mt-14 aspect-[4/3] overflow-hidden rounded-[28px] md:aspect-[16/8]"
      >
        <ProjectCover project={project} label="Imagen principal pendiente" />
      </motion.div>

      <div className="mt-20 grid gap-16 md:mt-28 md:gap-24">
        <Reveal className="grid gap-6 md:grid-cols-[1fr_1.6fr] md:gap-10">
          <SectionLabel n="01">Contexto y objetivo</SectionLabel>
          {project.context ? (
            <p className="text-lg leading-relaxed text-background/70">{project.context}</p>
          ) : (
            <PendingBlock title="Contexto u objetivo por completar">Qué se necesitaba resolver, para quién y con qué objetivo.</PendingBlock>
          )}
        </Reveal>

        <Reveal className="grid gap-6 md:grid-cols-[1fr_1.6fr] md:gap-10">
          <SectionLabel n="02">Solución y características</SectionLabel>
          <div className="flex flex-col gap-6">
            {project.solution ? (
              <p className="text-lg leading-relaxed text-background/70">{project.solution}</p>
            ) : (
              <PendingBlock title="Solución por completar">Cómo se abordó el proyecto y qué decisiones de diseño se tomaron.</PendingBlock>
            )}
            {project.features && project.features.length > 0 ? (
              <ul className="grid gap-3">
                {project.features.map((f) => (
                  <li key={f} className="flex gap-3 border-t border-background/10 pt-3 text-base text-background/75">
                    <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                    {f}
                  </li>
                ))}
              </ul>
            ) : (
              <PendingBlock title="Características principales por completar" />
            )}
          </div>
        </Reveal>

        <Reveal className="grid gap-6 md:grid-cols-[1fr_1.6fr] md:gap-10">
          <SectionLabel n="03">Tecnologías utilizadas</SectionLabel>
          {toolList.length > 0 ? (
            <ul className="flex flex-wrap gap-3">
              {toolList.map((t) => (
                <li key={t.id} className="flex items-center gap-3 rounded-full bg-background/[0.05] py-2 pr-5 pl-2 ring-1 ring-background/10">
                  <ToolLogo id={t.id} size={32} />
                  <span className="text-[15px] font-medium">{t.name}</span>
                </li>
              ))}
            </ul>
          ) : (
            <PendingBlock title="Tecnologías por confirmar" />
          )}
        </Reveal>

        <Reveal>
          <SectionLabel n="04">Galería</SectionLabel>
          {project.external && (
            <div className="mt-8 grid gap-6 md:grid-cols-[1fr_1.6fr] md:items-start md:gap-10">
              <div>
                <p className="kicker text-background/50">Proyecto original</p>
                <p className="mt-2 text-2xl font-semibold tracking-[-0.03em]">{project.external.title}</p>
              </div>
              <div className="flex flex-col items-start gap-6">
                <PendingBlock title="Descripción del proyecto por completar" className="w-full">
                  Breve texto sobre el proyecto publicado en Behance.
                </PendingBlock>
                <Cta variant="onDark" href={project.external.url} target="_blank" rel="noopener noreferrer">
                  {project.external.label}
                  <span className="sr-only"> (se abre en una pestaña nueva)</span>
                </Cta>
              </div>
            </div>
          )}
          <div className="mt-10">
            <Gallery images={project.gallery ?? []} title={project.title} placeholders={project.galleryPlaceholders} />
          </div>
        </Reveal>
      </div>
    </>
  )
}

function BackToTop() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const update = () => setVisible(window.scrollY > Math.max(800, window.innerHeight))
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  if (!visible) return null
  return (
    <button
      className="fixed right-5 bottom-6 z-30 flex items-center gap-2 rounded-full bg-void px-4 py-3 text-sm font-semibold text-background shadow-lg ring-1 ring-background/30 hover:text-glow focus-visible:outline-2 focus-visible:outline-primary"
      onClick={() => {
        document.getElementById('project-title')?.focus({ preventScroll: true })
        window.scrollTo({ top: 0, behavior: 'instant' })
      }}
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
        <path d="M8 14V2m-5 5 5-5 5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      Volver arriba
    </button>
  )
}

function ContinuousPortfolio({ project }: { project: Project }) {
  return (
    <main data-tone="dark" className="min-h-screen bg-void pt-32 pb-24 text-background md:pt-40">
      <header className="mx-auto mb-10 max-w-[1400px] px-5 md:px-10">
        <Cta variant="onDark" href={href('/')} onClick={backToProjects} arrow={false}>
          Volver a proyectos
        </Cta>
        <h1 id="project-title" tabIndex={-1} className="mt-7 text-[clamp(44px,7vw,96px)] leading-none font-black tracking-[-0.06em] outline-none">
          {project.title}
        </h1>
      </header>
      <div className="mx-auto max-w-[1400px] bg-neutral-900 leading-none">
        {project.strip?.map(({ base, width, height, alt, animated }, index) => (
          <picture key={base} className="block">
            {animated && <source media="(prefers-reduced-motion: reduce)" srcSet={`${base}-still.webp`} />}
            <img
              src={`${base}-${width}.webp`}
              srcSet={`${base}-540.webp 540w, ${base}-${width}.webp ${width}w`}
              sizes="(max-width: 1400px) 100vw, 1400px"
              width={width}
              height={height}
              style={{ aspectRatio: `${width} / ${height}` }}
              alt={alt}
              loading={index === 0 ? 'eager' : 'lazy'}
              fetchPriority={index === 0 ? 'high' : 'auto'}
              decoding="async"
              className="m-0 block h-auto w-full rounded-none border-0 p-0 shadow-none"
            />
          </picture>
        ))}
      </div>
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        {project.external && (
          <div className="mt-10">
            <Cta variant="onDark" href={project.external.url} target="_blank" rel="noopener noreferrer">
              {project.external.label}
              <span className="sr-only"> (se abre en una pestaña nueva)</span>
            </Cta>
          </div>
        )}
        <ProjectNav project={project} />
      </div>
      <BackToTop />
    </main>
  )
}

export default function ProjectDetail({ slug }: { slug: string }) {
  const project = projects.find((p) => p.slug === slug)
  if (!project) return <NotFound />
  if (project.strip?.length) return <ContinuousPortfolio project={project} />
  return (
    <main data-tone="dark" className="grain relative min-h-screen overflow-hidden bg-void px-5 pt-32 pb-24 text-background md:px-10 md:pt-44">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[70vh] bg-[radial-gradient(ellipse_at_50%_-10%,rgba(245,71,3,0.22),transparent_60%)]" />
      <div className="relative z-10 mx-auto max-w-[1248px]">
        {project.layout === 'album' ? <AlbumPage project={project} /> : <CasePage project={project} />}
        <ProjectNav project={project} />
      </div>
    </main>
  )
}
