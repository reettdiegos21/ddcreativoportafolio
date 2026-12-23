import type { ReactNode } from 'react'
import type { Project } from '../data/profile'
import Symbol from './Symbol'

/** Real cover when available; otherwise a clearly labelled brand placeholder (never stock posing as work). */
export function ProjectCover({ project, label = 'Portada pendiente', className = '' }: { project: Project; label?: string; className?: string }) {
  if (project.cover) return <img src={project.cover.src} alt={project.cover.alt} className={`size-full object-cover ${className}`} loading="lazy" />
  return (
    <div
      role="img"
      aria-label={`${project.title}: ${label.toLowerCase()}`}
      className={`relative flex size-full items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_115%,rgba(245,71,3,0.55),rgba(122,35,0,0.25)_38%,transparent_68%),linear-gradient(180deg,#1b1a18,#0f0e0d)] ${className}`}
    >
      <Symbol className="w-[38%] max-w-[220px] text-background/85 transition-transform duration-700 ease-out group-hover:scale-[1.06] group-hover:rotate-[-6deg]" />
      <Pending className="absolute top-4 left-4">{label}</Pending>
    </div>
  )
}

/** Small chip marking content that is still missing. */
export function Pending({ children = 'Pendiente', className = '' }: { children?: ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full bg-void/60 px-3 py-1.5 text-xs font-semibold text-glow ring-1 ring-glow/40 backdrop-blur-sm ${className}`}>
      <span aria-hidden className="size-1.5 rounded-full bg-glow" />
      {children}
    </span>
  )
}

/** Dashed frame for a missing block of text or media. */
export function PendingBlock({ title, children, className = '' }: { title: string; children?: ReactNode; className?: string }) {
  return (
    <div className={`flex flex-col items-start gap-3 rounded-[24px] border border-dashed border-background/20 p-6 md:p-8 ${className}`}>
      <Pending />
      <p className="text-base font-semibold text-background/80">{title}</p>
      {children && <p className="text-sm leading-relaxed text-background/50">{children}</p>}
    </div>
  )
}
