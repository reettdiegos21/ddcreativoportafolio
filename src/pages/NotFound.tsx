import { motion } from 'motion/react'
import { href } from '../lib/router'
import { openGame } from '../lib/game'
import Symbol from '../components/Symbol'
import Cta from '../components/Cta'

export default function NotFound() {
  return (
    <main data-tone="dark" className="grain relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-void px-6 py-32 text-center text-background">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-[-20%] h-[60%] bg-[radial-gradient(ellipse_at_50%_100%,rgba(122,35,0,0.5),transparent_65%)]" />
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex flex-col items-center"
      >
        <h1 className="flex items-center text-[120px] leading-none font-black tracking-[-0.06em] md:text-[240px]">
          4
          <Symbol className="mx-1 inline-block w-[0.95em] text-background" />
          4<span className="sr-only">: página no encontrada</span>
        </h1>
        <p className="kicker mt-6 text-glow">Te saliste de órbita</p>
        <p className="mt-4 max-w-[440px] text-lg text-background/65 md:text-xl">La página que buscas no existe o fue movida.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Cta href={href('/')}>Volver al inicio</Cta>
          <Cta variant="onDark" onClick={openGame} arrow={false}>
            Jugar Protect the Idea
          </Cta>
        </div>
      </motion.div>
    </main>
  )
}
