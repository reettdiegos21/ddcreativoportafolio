import { profile } from '../data/profile'
import { href } from '../lib/router'
import Cta from '../components/Cta'

export default function Privacy() {
  return (
    <main data-tone="light" className="min-h-screen bg-background px-5 pt-36 pb-24 text-foreground md:px-10 md:pt-44">
      <div className="mx-auto max-w-[860px]">
        <p className="kicker text-primary">Legal</p>
        <h1 className="mt-4 text-[40px] leading-tight font-semibold tracking-[-0.05em] md:text-[64px]">Aviso de privacidad</h1>
        <div className="mt-12 flex flex-col gap-6 border-t border-foreground/12 pt-10 text-base leading-relaxed text-muted md:text-lg">
          <p>
            Este sitio es el portafolio personal de <strong className="text-foreground">{profile.name}</strong>. Su único propósito es presentar mi
            perfil, experiencia y trabajo profesional.
          </p>
          <p>
            El sitio no utiliza formularios, cuentas de usuario ni cookies de seguimiento propias. Si me escribes a{' '}
            <a className="font-semibold text-primary underline-offset-4 hover:underline" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            , los datos que compartas se usarán solo para responder a tu mensaje.
          </p>
          <p>
            El navegador guarda localmente dos preferencias técnicas sin datos personales: si ya viste la pantalla de bienvenida durante la sesión y
            tu mejor puntuación en el juego opcional.
          </p>
          <p>Los enlaces a plataformas externas (como Behance o Unsplash) se rigen por las políticas de privacidad de cada servicio.</p>
        </div>
        <div className="mt-12">
          <Cta variant="ink" href={href('/')}>
            Volver al inicio
          </Cta>
        </div>
      </div>
    </main>
  )
}
