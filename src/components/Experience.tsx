import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react'
import { experience, shape } from '../data/profile'
import { SectionHeading } from './ui'

const ease = [0.22, 1, 0.36, 1] as const
const num = (i: number) => String(i + 1).padStart(2, '0')

function Block({ item, index, blockRef }: { item: (typeof experience)[number]; index: number; blockRef: (el: HTMLDivElement | null) => void }) {
  const local = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: local, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [160, -160])
  const rotate = useTransform(scrollYProgress, [0, 1], [-25, 25])

  return (
    <div
      ref={(el) => {
        local.current = el
        blockRef(el)
      }}
      className="relative flex flex-col gap-6 py-10 md:min-h-[90vh] md:gap-8 md:py-0 md:pt-[146px] md:pb-24 md:pl-6"
    >
      {/* Encabezado móvil */}
      <div className="md:hidden">
        <p className="text-[96px] leading-[0.9] font-extrabold tracking-tight text-primary">{num(index)}</p>
        <h3 className="mt-3 text-[26px] leading-tight font-semibold">{item.role}</h3>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <span className="rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-background">{item.company}</span>
        <span className="rounded-full bg-primary-soft px-4 py-2 text-sm font-semibold text-primary">{item.period}</span>
      </div>
      <p className="max-w-[580px] text-xl leading-[1.4] text-muted md:text-2xl">{item.summary}</p>
      <ul className="flex max-w-[580px] flex-col gap-4">
        {item.points.map((p, i) => (
          <motion.li
            key={p}
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: i * 0.1, ease }}
            className="flex gap-4 border-t border-foreground/10 pt-4 text-base leading-relaxed md:text-lg"
          >
            <span className="mt-0.5 text-sm font-bold text-primary tabular-nums">{num(i)}</span>
            {p}
          </motion.li>
        ))}
      </ul>
      <motion.img
        aria-hidden
        src={shape(item.shape)}
        alt=""
        style={{ y, rotate }}
        className="pointer-events-none absolute top-[22%] -right-4 -z-10 hidden w-[150px] lg:block xl:-right-10 xl:w-[170px]"
      />
    </div>
  )
}

export default function Experience() {
  const blocks = useRef<(HTMLDivElement | null)[]>([])
  const [active, setActive] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const probe = window.innerHeight * 0.5
      let current = 0
      blocks.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top <= probe) current = i
      })
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const current = experience[active]

  return (
    <section id="experiencia" className="relative px-4 py-24 md:px-6 md:py-32">
      <div className="mx-auto max-w-[1248px]">
        <SectionHeading eyebrow="Trayectoria profesional">Experiencia</SectionHeading>
        <div className="mt-8 flex flex-col md:mt-16 md:flex-row">
          {/* Columna sticky */}
          <div className="relative hidden w-[34%] shrink-0 pr-6 md:block">
            <div className="sticky top-24">
              <div className="h-[146px] overflow-hidden lg:h-[176px]">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.p
                    key={active}
                    initial={{ y: '100%' }}
                    animate={{ y: 0 }}
                    exit={{ y: '-100%' }}
                    transition={{ duration: 0.6, ease }}
                    className="text-[160px] leading-[0.92] font-extrabold tracking-[-0.04em] text-primary lg:text-[200px]"
                  >
                    {num(active)}
                  </motion.p>
                </AnimatePresence>
              </div>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35 }}
                  className="mt-4"
                >
                  <h3 className="text-[26px] leading-[1.15] font-semibold lg:text-[28px]">{current.role}</h3>
                  <p className="mt-2 text-base font-medium text-muted">{current.company}</p>
                </motion.div>
              </AnimatePresence>
              <div className="mt-8 flex gap-2">
                {experience.map((_, i) => (
                  <span key={i} className={`h-1.5 rounded-full transition-all duration-500 ${i === active ? 'w-10 bg-primary' : 'w-4 bg-foreground/15'}`} />
                ))}
              </div>
            </div>
          </div>
          {/* Bloques */}
          <div className="min-w-0 flex-1 divide-y divide-foreground/10 md:divide-y-0 md:border-l md:border-foreground/10">
            {experience.map((item, i) => (
              <Block key={item.company} item={item} index={i} blockRef={(el) => (blocks.current[i] = el)} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
