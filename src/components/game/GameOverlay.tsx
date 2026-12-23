import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { brand } from '../../lib/brand'
import { lockScroll, unlockScroll } from '../../lib/smooth-scroll'
import Cta from '../Cta'

/*
 * "Protect the Idea" — adaptation of the vanilla-JS Planet Defense game.
 * Mechanics kept from the original: a defender orbiting the planet aims at the
 * pointer and fires on click; asteroids enter from the four edges in three
 * sizes (speed inversely proportional to size) and head for the centre; the
 * number of simultaneous asteroids is 10 + destroyed / 6; radius collisions;
 * game over on contact with the planet; best score.
 * Rebuilt for the site: vector graphics in the identity language (thick
 * unfilled ring + Saturn ring at 26.7°), delta-time motion, touch + keyboard,
 * HiDPI canvas, scoped listeners and full cleanup, record in localStorage.
 */

type Phase = 'idle' | 'playing' | 'paused' | 'over'
type Point = { x: number; y: number }
type Asteroid = { x: number; y: number; vx: number; vy: number; r: number; rot: number; vr: number; shape: number[] }
type Bullet = { x: number; y: number; vx: number; vy: number; trail: Point[] }
type Burst = { x: number; y: number; r: number; age: number; frags: { a: number; v: number; s: number }[] }

const INK = brand.colors.foreground
const PAPER = brand.colors.background
const ORANGE = brand.colors.primary
const RECORD_KEY = 'btc:protect-the-idea:record'
const TILT = (-brand.orbitAngle * Math.PI) / 180

const readRecord = () => {
  try {
    return Number(window.localStorage.getItem(RECORD_KEY)) || 0
  } catch {
    return 0
  }
}

export default function GameOverlay({ onClose }: { onClose: () => void }) {
  const reduced = useReducedMotion()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const [phase, setPhase] = useState<Phase>('idle')
  const [score, setScore] = useState(0)
  const [record, setRecord] = useState(readRecord)
  const phaseRef = useRef<Phase>('idle')
  const api = useRef<{ start: () => void } | null>(null)

  const changePhase = useCallback((p: Phase) => {
    phaseRef.current = p
    setPhase(p)
  }, [])

  useEffect(() => {
    lockScroll()
    closeRef.current?.focus()
    return () => unlockScroll()
  }, [])

  // Engine
  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const reduce = Boolean(reduced)

    let w = 1
    let h = 1
    let s = 1
    let raf = 0
    let last = 0
    let aim = -Math.PI / 2
    let destroyed = 0
    let shock = -1
    let asteroids: Asteroid[] = []
    let bullets: Bullet[] = []
    let bursts: Burst[] = []
    const keys = { left: false, right: false }

    const R = () => 100 * s
    const cx = () => w / 2
    const cy = () => h / 2

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = Math.max(1, rect.width)
      h = Math.max(1, rect.height)
      s = Math.min(1.25, Math.min(w, h) / 760)
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const random = (from: number, to: number) => Math.floor(Math.random() * (to - from + 1)) + from

    const spawn = () => {
      const margin = 150 * s
      let x = 0
      let y = 0
      switch (random(1, 4)) {
        case 1:
          x = random(0, w)
          y = -margin
          break
        case 2:
          x = w + margin
          y = random(0, h)
          break
        case 3:
          x = random(0, w)
          y = h + margin
          break
        default:
          x = -margin
          y = random(0, h)
      }
      const size = random(1, 3)
      const dx = cx() - x
      const dy = cy() - y
      const len = Math.hypot(dx, dy) || 1
      const speed = (60 / size) * s // original: 1/size px per frame at 60fps
      const sides = random(5, 7)
      asteroids.push({
        x,
        y,
        vx: (dx / len) * speed,
        vy: (dy / len) * speed,
        r: (67 / size) * s,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.8,
        shape: Array.from({ length: sides }, () => 0.72 + Math.random() * 0.28),
      })
    }

    const fire = () => {
      if (phaseRef.current !== 'playing') return
      const start = 1.79 * R()
      const speed = 1200 * s // original: 20px per frame
      const x = cx() + Math.cos(aim) * start
      const y = cy() + Math.sin(aim) * start
      bullets.push({ x, y, vx: Math.cos(aim) * speed, vy: Math.sin(aim) * speed, trail: [] })
    }

    const explode = (a: Asteroid) => {
      bursts.push({
        x: a.x,
        y: a.y,
        r: a.r,
        age: 0,
        frags: reduce ? [] : Array.from({ length: 5 }, () => ({ a: Math.random() * Math.PI * 2, v: (60 + Math.random() * 80) * s, s: (3 + Math.random() * 3) * s })),
      })
    }

    const start = () => {
      asteroids = []
      bullets = []
      bursts = []
      destroyed = 0
      shock = -1
      setScore(0)
      changePhase('playing')
    }
    api.current = { start }

    const gameOver = () => {
      shock = 0
      changePhase('over')
      setRecord((prev) => {
        const next = Math.max(prev, destroyed)
        try {
          window.localStorage.setItem(RECORD_KEY, String(next))
        } catch {
          /* ignore */
        }
        return next
      })
    }

    const update = (dt: number) => {
      if (keys.left) aim -= 3 * dt
      if (keys.right) aim += 3 * dt
      for (const b of bursts) b.age += dt
      bursts = bursts.filter((b) => b.age < 0.6)
      if (shock >= 0) shock += dt
      if (phaseRef.current !== 'playing') return

      const limit = 10 + Math.floor(destroyed / 6)
      if (asteroids.length < limit) spawn()

      const trailLen = reduce ? 3 : 8
      for (const b of bullets) {
        b.trail.push({ x: b.x, y: b.y })
        if (b.trail.length > trailLen) b.trail.shift()
        b.x += b.vx * dt
        b.y += b.vy * dt
      }
      bullets = bullets.filter((b) => b.x > -50 && b.x < w + 50 && b.y > -50 && b.y < h + 50)

      const body = R()
      for (const a of asteroids) {
        a.x += a.vx * dt
        a.y += a.vy * dt
        a.rot += a.vr * dt
      }
      // Bullet ↔ asteroid
      const hit = new Set<Asteroid>()
      const spent = new Set<Bullet>()
      for (const b of bullets) {
        for (const a of asteroids) {
          if (hit.has(a)) continue
          if (Math.hypot(a.x - b.x, a.y - b.y) < a.r - 4 * s + 5.5 * s) {
            hit.add(a)
            spent.add(b)
            explode(a)
            destroyed += 1
            break
          }
        }
      }
      if (hit.size) {
        asteroids = asteroids.filter((a) => !hit.has(a))
        bullets = bullets.filter((b) => !spent.has(b))
        setScore(destroyed)
      }
      // Asteroid ↔ planet
      for (const a of asteroids) {
        if (Math.hypot(a.x - cx(), a.y - cy()) < a.r - 4 * s + body) {
          explode(a)
          gameOver()
          break
        }
      }
    }

    const drawPlanet = () => {
      const x = cx()
      const y = cy()
      const body = R()
      const bodyStroke = body * brand.ringStroke
      const rx = body * 1.62
      const ry = body * 0.42
      const ringW = body * 0.12
      ctx.lineCap = 'round'
      // back half of the Saturn ring
      ctx.strokeStyle = PAPER
      ctx.lineWidth = ringW
      ctx.beginPath()
      ctx.ellipse(x, y, rx, ry, TILT, Math.PI, Math.PI * 2)
      ctx.stroke()
      // the identity ring: thick, unfilled
      ctx.lineWidth = bodyStroke
      ctx.beginPath()
      ctx.arc(x, y, body - bodyStroke / 2, 0, Math.PI * 2)
      ctx.stroke()
      // front half, separated by a gap so it reads in front of the planet
      ctx.strokeStyle = INK
      ctx.lineWidth = ringW + body * 0.1
      ctx.beginPath()
      ctx.ellipse(x, y, rx, ry, TILT, 0.12, Math.PI - 0.12)
      ctx.stroke()
      ctx.strokeStyle = PAPER
      ctx.lineWidth = ringW
      ctx.beginPath()
      ctx.ellipse(x, y, rx, ry, TILT, 0, Math.PI)
      ctx.stroke()
    }

    const drawDefender = () => {
      const r = 1.82 * R()
      ctx.save()
      ctx.shadowColor = ORANGE
      ctx.shadowBlur = 14 * s
      ctx.strokeStyle = ORANGE
      ctx.lineWidth = R() * 0.1
      ctx.lineCap = 'round'
      ctx.beginPath()
      ctx.arc(cx(), cy(), r, aim - 0.26, aim + 0.26)
      ctx.stroke()
      ctx.fillStyle = ORANGE
      ctx.beginPath()
      ctx.arc(cx() + Math.cos(aim) * (r + R() * 0.16), cy() + Math.sin(aim) * (r + R() * 0.16), R() * 0.035, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
    }

    const draw = () => {
      ctx.fillStyle = INK
      ctx.fillRect(0, 0, w, h)
      // orbit guide
      ctx.save()
      ctx.setLineDash([2 * s, 7 * s])
      ctx.strokeStyle = 'rgba(251,250,248,0.14)'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.arc(cx(), cy(), 1.82 * R(), 0, Math.PI * 2)
      ctx.stroke()
      ctx.restore()

      // asteroids: angular forms, the opposite of the circle
      ctx.lineWidth = 1.6 * s
      ctx.lineJoin = 'round'
      for (const a of asteroids) {
        ctx.beginPath()
        a.shape.forEach((k, i) => {
          const t = a.rot + (i / a.shape.length) * Math.PI * 2
          const px = a.x + Math.cos(t) * a.r * k
          const py = a.y + Math.sin(t) * a.r * k
          if (i === 0) ctx.moveTo(px, py)
          else ctx.lineTo(px, py)
        })
        ctx.closePath()
        ctx.fillStyle = INK
        ctx.fill()
        ctx.strokeStyle = 'rgba(251,250,248,0.7)'
        ctx.stroke()
      }

      drawPlanet()
      drawDefender()

      // bullets with a luminous trail
      ctx.save()
      ctx.globalCompositeOperation = 'lighter'
      ctx.lineCap = 'round'
      for (const b of bullets) {
        for (let i = 1; i < b.trail.length; i++) {
          const p0 = b.trail[i - 1]
          const p1 = b.trail[i]
          ctx.strokeStyle = `rgba(245,71,3,${(i / b.trail.length) * 0.55})`
          ctx.lineWidth = 3 * s * (i / b.trail.length)
          ctx.beginPath()
          ctx.moveTo(p0.x, p0.y)
          ctx.lineTo(p1.x, p1.y)
          ctx.stroke()
        }
        const len = Math.hypot(b.vx, b.vy) || 1
        ctx.strokeStyle = '#ff8a4c'
        ctx.lineWidth = 4 * s
        ctx.beginPath()
        ctx.moveTo(b.x - (b.vx / len) * 9 * s, b.y - (b.vy / len) * 9 * s)
        ctx.lineTo(b.x, b.y)
        ctx.stroke()
      }
      ctx.restore()

      // impacts: expanding concentric rings
      for (const b of bursts) {
        const dur = 0.45
        for (const delay of [0, 0.08]) {
          const e = Math.min(1, Math.max(0, (b.age - delay) / dur))
          if (e <= 0 || e >= 1) continue
          ctx.strokeStyle = `rgba(245,71,3,${1 - e})`
          ctx.lineWidth = 2.5 * s * (1 - e) + 0.5
          ctx.beginPath()
          ctx.arc(b.x, b.y, b.r * (0.6 + 1.4 * e), 0, Math.PI * 2)
          ctx.stroke()
        }
        const e = Math.min(1, b.age / 0.55)
        ctx.fillStyle = `rgba(251,250,248,${1 - e})`
        for (const f of b.frags) {
          const fx = b.x + Math.cos(f.a) * f.v * b.age
          const fy = b.y + Math.sin(f.a) * f.v * b.age
          ctx.beginPath()
          ctx.moveTo(fx + Math.cos(f.a) * f.s, fy + Math.sin(f.a) * f.s)
          ctx.lineTo(fx + Math.cos(f.a + 2.4) * f.s, fy + Math.sin(f.a + 2.4) * f.s)
          ctx.lineTo(fx + Math.cos(f.a - 2.4) * f.s, fy + Math.sin(f.a - 2.4) * f.s)
          ctx.fill()
        }
      }

      // game over shockwave from the planet
      if (shock >= 0) {
        const dur = reduce ? 0.25 : 0.8
        const e = Math.min(1, shock / dur)
        if (e < 1) {
          const maxR = reduce ? R() * 2.4 : Math.hypot(w, h) / 2
          ctx.strokeStyle = `rgba(245,71,3,${1 - e})`
          ctx.lineWidth = 6 * s * (1 - e) + 1
          ctx.beginPath()
          ctx.arc(cx(), cy(), R() + (maxR - R()) * e, 0, Math.PI * 2)
          ctx.stroke()
        }
      }

      // score lives inside the symbol
      if (phaseRef.current === 'playing' || phaseRef.current === 'paused') {
        ctx.fillStyle = PAPER
        ctx.font = `700 ${Math.round(R() * 0.46)}px Montserrat, sans-serif`
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText(String(destroyed), cx(), cy() + R() * 0.03)
      }
    }

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60
      last = now
      if (phaseRef.current === 'idle' && !reduce) aim += dt * 0.4
      if (phaseRef.current !== 'paused') update(dt)
      draw()
    }

    const toLocal = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      return { x: e.clientX - rect.left, y: e.clientY - rect.top }
    }
    const onPointerMove = (e: PointerEvent) => {
      if (phaseRef.current !== 'playing') return
      const p = toLocal(e)
      aim = Math.atan2(p.y - cy(), p.x - cx())
    }
    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 || phaseRef.current !== 'playing') return
      const p = toLocal(e)
      aim = Math.atan2(p.y - cy(), p.x - cx())
      fire()
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') keys.left = true
      else if (e.key === 'ArrowRight') keys.right = true
      else if ((e.key === ' ' || e.key === 'Enter') && phaseRef.current === 'playing') {
        if ((e.target as HTMLElement | null)?.closest('button')) return
        e.preventDefault()
        fire()
      } else if (e.key.toLowerCase() === 'p') {
        if (phaseRef.current === 'playing') changePhase('paused')
        else if (phaseRef.current === 'paused') changePhase('playing')
      } else return
    }
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') keys.left = false
      if (e.key === 'ArrowRight') keys.right = false
    }
    const onVisibility = () => {
      if (document.hidden && phaseRef.current === 'playing') changePhase('paused')
      last = 0
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    canvas.addEventListener('pointermove', onPointerMove)
    canvas.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    document.addEventListener('visibilitychange', onVisibility)
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      canvas.removeEventListener('pointermove', onPointerMove)
      canvas.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
      document.removeEventListener('visibilitychange', onVisibility)
      api.current = null
    }
  }, [reduced, changePhase])

  // Escape closes; Tab stays inside the dialog.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const items = dialogRef.current.querySelectorAll<HTMLElement>('button:not([disabled]), a[href]')
        if (!items.length) return
        const first = items[0]
        const lastEl = items[items.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          lastEl.focus()
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const panel = phase === 'idle' || phase === 'over' || phase === 'paused'

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="game-title"
      className="fixed inset-0 z-[85] bg-foreground text-background"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <canvas ref={canvasRef} className={`absolute inset-0 size-full touch-none ${phase === 'playing' ? 'cursor-crosshair' : ''}`} aria-hidden />

      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-5 md:p-8">
        <p className="kicker text-background/70">
          <span lang="en">Protect the Idea</span> · Récord <span className="text-glow tabular-nums">{record}</span>
        </p>
        <div className="pointer-events-auto flex items-center gap-2">
          {(phase === 'playing' || phase === 'paused') && (
            <button
              onClick={() => changePhase(phase === 'playing' ? 'paused' : 'playing')}
              className="rounded-full px-4 py-2.5 text-sm font-medium text-background/80 ring-1 ring-background/20 transition-colors hover:text-glow"
            >
              {phase === 'playing' ? 'Pausa' : 'Continuar'}
            </button>
          )}
          <button
            ref={closeRef}
            onClick={onClose}
            aria-label="Cerrar el juego y volver al portafolio"
            className="flex size-11 items-center justify-center rounded-full ring-1 ring-background/20 transition-colors hover:bg-background hover:text-foreground"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
              <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {phase === 'over' ? `Ciclo completado. ${score} asteroides destruidos. Récord ${record}.` : phase === 'paused' ? 'Juego en pausa.' : ''}
      </p>

      {panel && (
        <div className="absolute inset-x-0 bottom-0 flex justify-center p-5 md:p-10">
          <motion.div
            key={phase}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: phase === 'over' ? 0.5 : 0 }}
            className="w-full max-w-[520px] rounded-[28px] bg-void/85 p-7 text-center ring-1 ring-background/10 backdrop-blur-md md:p-9"
          >
            {phase === 'idle' && (
              <>
                <h2 id="game-title" lang="en" className="text-[32px] leading-tight font-semibold tracking-[-0.04em] md:text-[40px]">
                  Protect the Idea
                </h2>
                <p className="mt-3 text-base text-background/65">
                  El círculo es la idea. Gira el defensor con el cursor, el dedo o las flechas, y dispara con clic, toque o barra espaciadora.
                </p>
                <div className="mt-6 flex justify-center">
                  <Cta onClick={() => api.current?.start()}>Jugar</Cta>
                </div>
              </>
            )}
            {phase === 'paused' && (
              <>
                <h2 id="game-title" className="text-[32px] font-semibold tracking-[-0.04em]">
                  Pausa
                </h2>
                <p className="mt-2 text-base text-background/65">Pulsa P o el botón para continuar.</p>
                <div className="mt-6 flex justify-center">
                  <Cta onClick={() => changePhase('playing')} arrow={false}>
                    Continuar
                  </Cta>
                </div>
              </>
            )}
            {phase === 'over' && (
              <>
                <h2 id="game-title" className="text-[32px] leading-tight font-semibold tracking-[-0.04em] md:text-[40px]">
                  Ciclo completado
                </h2>
                <p className="mt-4 flex items-baseline justify-center gap-6 tabular-nums">
                  <span>
                    <span className="block text-[44px] leading-none font-bold">{score}</span>
                    <span className="text-xs text-background/50">destruidos</span>
                  </span>
                  <span>
                    <span className="block text-[44px] leading-none font-bold text-glow">{record}</span>
                    <span className="text-xs text-background/50">récord</span>
                  </span>
                </p>
                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <Cta onClick={() => api.current?.start()}>Jugar de nuevo</Cta>
                  <Cta variant="onDark" onClick={onClose} arrow={false}>
                    Volver al portafolio
                  </Cta>
                </div>
              </>
            )}
          </motion.div>
        </div>
      )}
      {phase === 'playing' && (
        <h2 id="game-title" className="sr-only">
          Protect the Idea, en juego
        </h2>
      )}
    </motion.div>
  )
}
