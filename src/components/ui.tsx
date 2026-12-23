import type { ReactNode, AnchorHTMLAttributes } from 'react'
import { motion } from 'motion/react'

/** Cohesion's signature double surface: tinted outer frame (48px) + light inner card (24px). */
export function Frame({
  children,
  className = '',
  innerClassName = '',
  dark = false,
}: {
  children: ReactNode
  className?: string
  innerClassName?: string
  dark?: boolean
}) {
  return (
    <div className={`frame rounded-[32px] p-3 md:rounded-[48px] md:p-6 ${className}`}>
      <div
        className={`h-full rounded-[20px] md:rounded-[24px] ${dark ? 'bg-foreground text-background' : 'bg-background'} ${innerClassName}`}
      >
        {children}
      </div>
    </div>
  )
}

export function SectionHeading({ children, eyebrow }: { children: ReactNode; eyebrow?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center gap-3 text-center"
    >
      {eyebrow && (
        <span className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-primary uppercase">
          <span aria-hidden>✦</span>
          {eyebrow}
          <span aria-hidden>✦</span>
        </span>
      )}
      <h2 className="text-[28px] leading-tight font-semibold tracking-tight md:text-[32px]">{children}</h2>
    </motion.div>
  )
}

type PillProps = AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: 'dark' | 'primary' | 'light'; children: ReactNode }

export function PillLink({ variant = 'dark', className = '', children, ...rest }: PillProps) {
  const styles = {
    dark: 'bg-foreground text-background hover:bg-primary',
    primary: 'bg-primary text-background hover:bg-foreground',
    light: 'bg-background text-foreground ring-1 ring-foreground/10 hover:bg-foreground hover:text-background',
  }[variant]
  return (
    <a
      className={`group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-semibold transition-colors duration-300 ${styles} ${className}`}
      {...rest}
    >
      {children}
      <Arrow className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </a>
  )
}

export function Arrow({ className = '', size = 16 }: { className?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden className={className}>
      <path d="M4.5 11.5l7-7M5.5 4.5h6v6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Check({ className = '' }: { className?: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden className={className}>
      <circle cx="10" cy="10" r="10" fill="currentColor" opacity="0.12" />
      <path d="M6 10.2l2.6 2.6L14 7.4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
