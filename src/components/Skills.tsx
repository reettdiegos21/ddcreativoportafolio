import { useRef, useState, type CSSProperties } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { profile, softSkills, technicalSkills, tools, type ToolId } from '../data/profile'
import ToolLogo from './ToolLogo'
import OrbitGlow from './OrbitGlow'

const ease = [0.22, 1, 0.36, 1] as const

/** Radii in % of the diagram width; each orbit turns at its own pace and direction. */
const orbits = [
  { r: 21, duration: 70, reverse: false, ids: ['ps', 'ai', 'id'] as ToolId[] },
  { r: 33, duration: 95, reverse: true, ids: ['ae', 'me', 'xd'] as ToolId[] },
  { r: 45, duration: 120, reverse: false, ids: ['figma', 'wp', 'capcut'] as ToolId[] },
]

function Chips({ title, items, accent = false }: { title: string; items: string[]; accent?: boolean }) {
  return (
    <div className="flex flex-col gap-5">
      <h3 className="kicker text-foreground/60">{title}</h3>
      <ul className="flex flex-wrap gap-2.5">
        {items.map((s) => (
          <li
            key={s}
            className={`rounded-full px-4 py-2.5 text-[15px] font-medium ring-1 transition-colors duration-300 ${
              accent ? 'text-primary ring-primary/40 hover:bg-primary hover:text-background' : 'ring-foreground/15 hover:bg-foreground hover:text-background'
            }`}
          >
            {s}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Skills() {
  const [selected, setSelected] = useState<ToolId>('ps')
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const reduced = useReducedMotion()
  const diagram = useRef<HTMLDivElement>(null)
  const frame = useRef(0)
  const current = tools.find((t) => t.id === selected) ?? tools[0]
  const activeOrbit = orbits.findIndex((o) => o.ids.includes(selected))
  const hold = hovered || focused

  // Chrome highlights turn toward the pointer.
  const onMove = (e: React.PointerEvent) => {
    const el = diagram.current
    if (!el || e.pointerType !== 'mouse') return
    cancelAnimationFrame(frame.current)
    const { clientX, clientY } = e
    frame.current = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect()
      const a = (Math.atan2(clientY - (r.top + r.height / 2), clientX - (r.left + r.width / 2)) * 180) / Math.PI
      el.style.setProperty('--chrome-angle', `${a + 90}deg`)
    })
  }

  return (
    <section id="habilidades" data-tone="light" className="relative overflow-hidden bg-paper px-5 py-24 text-foreground md:px-10 md:py-32">
      <OrbitGlow from={200} to={130} strength={0.12} />
      <div className="relative mx-auto grid max-w-[1248px] items-center gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div className="flex flex-col gap-8">
          <div>
            <p className="kicker text-primary">Habilidades · Herramientas y competencias</p>
            <h2 className="mt-4 text-[clamp(38px,5vw,72px)] leading-[1.02] font-semibold tracking-[-0.055em]">Sistema orbital.</h2>
            <p className="mt-5 max-w-[460px] text-base leading-relaxed text-muted md:text-lg">
              El software con el que trabajo a diario gira alrededor de un mismo núcleo. Selecciona una herramienta para conocer su uso.
            </p>
          </div>

          <div className="min-h-[172px] border-t border-foreground/15 pt-6 sm:min-h-[150px]" aria-live="polite" aria-atomic="true">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.id}
                initial={reduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: reduced ? 0 : 0.35, ease }}
                className="flex items-start gap-5"
              >
                <ToolLogo id={current.id} size={48} />
                <div>
                  <p className="text-2xl font-semibold tracking-[-0.03em]">{current.name}</p>
                  <p className="mt-2 max-w-[420px] text-base leading-relaxed text-muted">{current.description}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div
          ref={diagram}
          onPointerMove={onMove}
          onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(true)}
          onPointerLeave={(e) => e.pointerType === 'mouse' && setHovered(false)}
          onFocus={() => setFocused(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false)
          }}
          className={`relative mx-auto aspect-square w-full max-w-[580px] [container-type:inline-size] ${hold ? 'orbit-paused' : ''}`}
        >
          <svg viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 size-full" aria-hidden>
            {orbits.map((o, i) => (
              <circle
                key={o.r}
                cx="50"
                cy="50"
                r={o.r}
                fill="none"
                stroke={i === activeOrbit ? 'var(--primary)' : 'rgb(27 27 27 / 0.16)'}
                strokeWidth={i === activeOrbit ? 0.35 : 0.2}
                strokeDasharray={i === activeOrbit ? undefined : '0.6 0.9'}
                className="transition-[stroke] duration-400 motion-reduce:transition-none"
              />
            ))}
          </svg>

          {/* Core */}
          <div className="pointer-events-none absolute top-1/2 left-1/2 flex size-[27%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-foreground text-center text-background shadow-[0_20px_50px_-15px_rgba(27,27,27,0.6)] select-none">
            <span className="kicker text-[clamp(7px,1.6cqw,10px)] text-glow">Núcleo</span>
            <span className="mt-1 px-2 text-[clamp(11px,3cqw,17px)] leading-tight font-semibold">{profile.role}</span>
          </div>

          <ul aria-label="Herramientas" className="pointer-events-none absolute inset-0">
            {orbits.map((o) => (
              <li key={o.r} className="contents">
                <div
                  className={`pointer-events-none absolute inset-0 ${o.reverse ? 'orbit-spin-reverse' : 'orbit-spin'}`}
                  style={{ '--orbit-duration': `${o.duration}s` } as CSSProperties}
                >
                  {o.ids.map((id, k) => {
                    const tool = tools.find((t) => t.id === id)!
                    const angle = k * 120 + o.r * 4
                    const active = id === selected
                    return (
                      <div
                        key={id}
                        className={`pointer-events-none absolute top-1/2 left-1/2 size-0 ${active ? 'z-20' : 'z-10 hover:z-30 focus-within:z-30'}`}
                        style={{ transform: `rotate(${angle}deg) translateX(${o.r}cqw) rotate(${-angle}deg)` }}
                      >
                        <div
                          className={`size-0 ${o.reverse ? 'orbit-spin' : 'orbit-spin-reverse'}`}
                          style={{ '--orbit-duration': `${o.duration}s` } as CSSProperties}
                        >
                          <div className="w-max -translate-x-1/2 -translate-y-1/2">
                            <button
                              type="button"
                              data-tool={id}
                              onClick={() => setSelected(id)}
                              aria-pressed={active}
                              aria-label={`Ver descripción de ${tool.name}`}
                              className={`chrome pointer-events-auto relative flex size-[11cqw] min-h-11 min-w-11 cursor-pointer touch-manipulation items-center justify-center rounded-full shadow-[inset_0_0_0_1px_rgba(255,255,255,0.9),0_12px_22px_-10px_rgba(27,27,27,0.55)] transition-transform duration-300 motion-reduce:transition-none hover:scale-110 focus-visible:scale-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${
                                active ? 'scale-110 ring-2 ring-primary ring-offset-2 ring-offset-paper focus-visible:outline-offset-[5px]' : ''
                              }`}
                            >
                              <span className="pointer-events-none flex size-[64%] items-center justify-center rounded-full bg-background/85">
                                <ToolLogo id={id} size={28} />
                              </span>
                            </button>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative mx-auto mt-20 grid max-w-[1248px] gap-12 border-t border-foreground/15 pt-12 lg:grid-cols-[1.6fr_1fr]">
        <Chips title="Habilidades técnicas" items={technicalSkills} />
        <Chips title="Habilidades blandas" items={softSkills} accent />
      </div>
    </section>
  )
}
