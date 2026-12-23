import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { navLinks, profile } from '../data/profile'
import { scrollToSection } from '../lib/smooth-scroll'

type Tone = 'dark' | 'light'

/** Active section + the tone (night/day) of whatever sits under the floating nav. */
function useNavState(enabled: boolean) {
  const [active, setActive] = useState('inicio')
  const [tone, setTone] = useState<Tone>('dark')
  useEffect(() => {
    let frame = 0
    const measure = () => {
      frame = 0
      const probe = window.innerHeight * 0.4
      let current = 'inicio'
      if (enabled) {
        for (const { id } of navLinks) {
          const el = document.getElementById(id)
          if (el && el.getBoundingClientRect().top <= probe) current = id
        }
        setActive(current)
      }
      const under = document.elementsFromPoint(window.innerWidth / 2, 44).find((el) => !el.closest('header'))
      const t = under?.closest<HTMLElement>('[data-tone]')?.dataset.tone
      setTone(t === 'light' ? 'light' : 'dark')
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure)
    }
    measure()
    const late = window.setTimeout(measure, 600)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(late)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [enabled])
  return { active, tone }
}

/** The logo inside a ring that draws as you travel the page and flashes when it closes. */
function ProgressLogo({ size }: { size: number }) {
  const { scrollYProgress } = useScroll()
  const [done, setDone] = useState(false)
  useMotionValueEvent(scrollYProgress, 'change', (v) => setDone(v > 0.995))
  return (
    <span className="relative flex shrink-0 items-center justify-center" style={{ width: size, height: size }}>
      <svg viewBox="0 0 48 48" className="absolute inset-0 size-full -rotate-90" aria-hidden>
        <circle cx="24" cy="24" r="22" fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth="2" />
        <motion.circle cx="24" cy="24" r="22" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" style={{ pathLength: scrollYProgress }} />
      </svg>
      <motion.span
        aria-hidden
        className="absolute inset-0 rounded-full"
        animate={done ? { boxShadow: ['0 0 0 0 rgba(245,71,3,0)', '0 0 22px 6px rgba(245,71,3,0.65)', '0 0 10px 2px rgba(245,71,3,0.35)'] } : { boxShadow: '0 0 0 0 rgba(245,71,3,0)' }}
        transition={{ duration: 0.9 }}
      />
      <img src={profile.logo} alt="" className="rounded-full" style={{ width: size - 10, height: size - 10 }} />
    </span>
  )
}

export default function Nav({ isHome }: { isHome: boolean }) {
  const { active, tone } = useNavState(isHome)
  const [open, setOpen] = useState(false)
  const dark = tone === 'dark'

  const go = (id: string) => {
    setOpen(false)
    scrollToSection(id)
  }

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4 md:top-6">
      <motion.nav
        aria-label="Navegación principal"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className={`pointer-events-auto w-full max-w-[560px] rounded-[32px] p-1.5 ring-1 backdrop-blur-md transition-colors duration-500 lg:w-auto lg:max-w-none lg:rounded-full ${
          dark
            ? 'bg-void/60 text-background shadow-[0_10px_40px_-12px_rgba(0,0,0,0.6)] ring-background/10'
            : 'bg-background/80 text-foreground shadow-[0_10px_40px_-12px_rgba(27,27,27,0.18)] ring-foreground/5'
        }`}
      >
        {/* Desktop */}
        <div className="hidden items-center gap-1 lg:flex">
          <button onClick={() => go('inicio')} className="mr-1 flex shrink-0 items-center justify-center rounded-full" aria-label={`${profile.name} — ir al inicio`}>
            <ProgressLogo size={46} />
          </button>
          {navLinks.map((l) => {
            const isActive = isHome && active === l.id
            return (
              <button
                key={l.id}
                onClick={() => go(l.id)}
                aria-current={isActive ? 'true' : undefined}
                className={`relative rounded-full px-[18px] py-3 text-[15px] font-medium transition-colors duration-300 ${
                  isActive ? 'text-background' : dark ? 'text-background/65 hover:text-background' : 'text-foreground/70 hover:text-foreground'
                }`}
              >
                {isActive && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-primary" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                )}
                <span className="relative">{l.label}</span>
              </button>
            )
          })}
        </div>

        {/* Tablet / móvil */}
        <div className="flex items-center justify-between lg:hidden">
          <button onClick={() => go('inicio')} className="flex items-center gap-3 rounded-full pr-3" aria-label="Ir al inicio">
            <ProgressLogo size={44} />
            <span className="text-[15px] font-bold tracking-tight">{profile.name}</span>
          </button>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            className={`flex size-11 items-center justify-center rounded-full transition-colors hover:bg-primary hover:text-background ${
              dark ? 'bg-background text-foreground' : 'bg-foreground text-background'
            }`}
          >
            <span className="relative block h-3 w-4">
              <span className={`absolute left-0 h-0.5 w-4 rounded bg-current transition-all duration-300 ${open ? 'top-[5px] rotate-45' : 'top-0'}`} />
              <span className={`absolute left-0 h-0.5 w-4 rounded bg-current transition-all duration-300 ${open ? 'top-[5px] -rotate-45' : 'top-[10px]'}`} />
            </span>
          </button>
        </div>
        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden lg:hidden"
            >
              <ul className="flex flex-col gap-1 px-1 pt-3 pb-1">
                {navLinks.map((l) => {
                  const isActive = isHome && active === l.id
                  return (
                    <li key={l.id}>
                      <button
                        onClick={() => go(l.id)}
                        aria-current={isActive ? 'true' : undefined}
                        className={`w-full rounded-full px-5 py-3 text-left text-base font-medium transition-colors ${
                          isActive ? 'bg-primary text-background' : dark ? 'hover:bg-background/10' : 'hover:bg-foreground/5'
                        }`}
                      >
                        {l.label}
                      </button>
                    </li>
                  )
                })}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </header>
  )
}
