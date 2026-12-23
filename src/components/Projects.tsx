import { motion } from 'motion/react'
import { profile, projects, type Project } from '../data/profile'
import { eclipse, orbPresets } from '../lib/brand'
import { href } from '../lib/router'
import Orb from './Orb/Orb'
import Cta from './Cta'
import { ProjectCover } from './ProjectParts'
import { Arrow } from './ui'

const ease = [0.22, 1, 0.36, 1] as const
const pad = (n: number) => String(n).padStart(2, '0')

/** The whole card is one link to the project's page. */
function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.8, ease, delay: index * 0.12 }}
    >
      <a
        href={href(`/proyectos/${project.slug}`)}
        data-cursor="Ver"
        className="group flex h-full flex-col overflow-hidden rounded-[28px] bg-background/[0.04] ring-1 ring-background/10 transition-[transform,box-shadow,background-color] duration-500 ease-out hover:-translate-y-1.5 hover:bg-background/[0.07] hover:shadow-[0_30px_80px_-30px_rgba(245,71,3,0.55)] hover:ring-primary/60 focus-visible:-translate-y-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-void"
      >
        <div aria-hidden className="aspect-[4/3] overflow-hidden">
          <ProjectCover project={project} />
        </div>
        <div className="flex flex-1 flex-col p-6 md:p-8">
          <p className="kicker flex items-center gap-3 text-glow">
            <span className="tabular-nums text-background/40">{pad(index + 1)}</span>
            {project.category ?? 'Proyecto'}
          </p>
          <h3 className="mt-4 text-[clamp(28px,3.2vw,44px)] leading-[1.05] font-semibold tracking-[-0.045em]">{project.title}</h3>
          <p className="mt-3 max-w-[460px] text-base leading-relaxed text-background/60">{project.summary}</p>
          <span className="mt-auto inline-flex items-center gap-3 pt-8 text-[15px] font-semibold">
            Ver proyecto
            <span className="flex size-10 items-center justify-center rounded-full ring-1 ring-background/25 transition-[background-color,color,transform] duration-300 group-hover:rotate-45 group-hover:bg-primary group-hover:text-background group-hover:ring-primary group-focus-visible:bg-primary group-focus-visible:ring-primary">
              <Arrow />
            </span>
          </span>
        </div>
      </a>
    </motion.li>
  )
}

export default function Projects() {
  return (
    <section id="proyectos" data-tone="dark" className="grain relative overflow-hidden bg-void px-5 pt-10 pb-28 text-background md:px-10 md:pb-36">
      {/* Saturn's ring seen edge-on: a luminous horizon under the work */}
      <div aria-hidden className="pointer-events-none absolute bottom-[-46%] left-1/2 aspect-square w-[min(130vw,1150px)] -translate-x-1/2 opacity-90 md:bottom-[-52%]">
        <Orb {...orbPresets.dark} backgroundColor={eclipse.void} size={1.05} tiltX={66} glow={1.1} speed={0.5} maxDpr={1} intro={false} />
      </div>

      <div className="relative z-10 mx-auto max-w-[1248px]">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="kicker text-glow">Proyectos · Deep field</p>
            <h2 className="mt-4 text-[clamp(44px,7vw,110px)] leading-[0.95] font-black tracking-[-0.065em]">Proyectos.</h2>
          </div>
          <p className="max-w-[380px] text-base text-background/60">Selecciona un proyecto para ver su contexto, proceso y piezas.</p>
        </div>

        {projects.length === 0 ? (
          <p className="mt-16 text-lg text-background/60">Los casos de estudio se publicarán pronto.</p>
        ) : (
          <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-16 lg:gap-8">
            {projects.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} />
            ))}
          </ul>
        )}

        <div className="mt-16 flex flex-col items-start gap-5 border-t border-background/10 pt-10 md:flex-row md:items-center md:justify-between">
          <p className="max-w-[460px] text-base text-background/60">Mientras tanto, el portafolio completo está disponible en Behance.</p>
          <Cta variant="onDark" href={profile.behance} target="_blank">
            Ver más en Behance
          </Cta>
        </div>
      </div>
    </section>
  )
}
