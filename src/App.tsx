import { Suspense, useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import Cursor from './components/Cursor'
import Footer from './components/Footer'
import Intro from './components/Intro'
import Nav from './components/Nav'
import GameHost from './components/game/GameHost'
import { profile, projects } from './data/profile'
import { useRoute } from './lib/router'
import { useSmoothScroll } from './lib/smooth-scroll'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Privacy from './pages/Privacy'
import ProjectDetail from './pages/ProjectDetail'

const baseTitle = `${profile.name} — Diseño Estratégico y Dirección Creativa`

function resolve(route: string) {
  if (route === '/' || route === '') return { key: 'home', title: baseTitle, el: <Home /> }
  if (route === '/privacidad') return { key: 'privacy', title: `Aviso de privacidad · ${profile.name}`, el: <Privacy /> }
  const m = route.match(/^\/proyectos\/([\w-]+)$/)
  if (m) return { key: `p-${m[1]}`, title: `${projects.find((p) => p.slug === m[1])?.title ?? 'Proyecto'} · ${profile.name}`, el: <ProjectDetail slug={m[1]} /> }
  return { key: '404', title: `Página no encontrada · ${profile.name}`, el: <NotFound /> }
}

export default function App() {
  useSmoothScroll()
  const route = useRoute()
  const page = resolve(route)
  const continuous = page.key === 'p-conceptos-creativos'

  useEffect(() => {
    document.title = page.title
  }, [page.title])

  return (
    <>
      <Nav isHome={page.key === 'home'} />
      <AnimatePresence mode="wait">
        <motion.div
          key={page.key}
          initial={continuous ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: continuous ? 0 : -24 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <Suspense fallback={null}>{page.el}</Suspense>
        </motion.div>
      </AnimatePresence>
      <Footer isHome={page.key === 'home'} />
      <Cursor />
      <GameHost />
      <Intro />
    </>
  )
}
