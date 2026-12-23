import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import { GAME_EVENT } from '../../lib/game'

// The game code is only downloaded when someone chooses to play.
const GameOverlay = lazy(() => import('./GameOverlay'))

export default function GameHost() {
  const [open, setOpen] = useState(false)
  const returnFocus = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const onOpen = () => {
      returnFocus.current = document.activeElement as HTMLElement | null
      setOpen(true)
    }
    window.addEventListener(GAME_EVENT, onOpen)
    return () => window.removeEventListener(GAME_EVENT, onOpen)
  }, [])

  const close = useCallback(() => {
    setOpen(false)
    requestAnimationFrame(() => returnFocus.current?.focus?.())
  }, [])

  return (
    <Suspense fallback={null}>
      <AnimatePresence>{open && <GameOverlay key="game" onClose={close} />}</AnimatePresence>
    </Suspense>
  )
}
