import SpecularButton, { type SpecularButtonProps } from './SpecularButton/SpecularButton'
import { Arrow } from './ui'
import { brand } from '../lib/brand'

const { background, primary, foreground } = brand.colors

/**
 * The portfolio's single call-to-action language, built on SpecularButton.
 * - primary:   solid orange with a paper rim light (night surfaces, key actions)
 * - ink:       solid ink with an orange rim light (day surfaces)
 * - secondary: outlined ink on day surfaces
 * - onDark:    translucent glass with an orange rim light (night surfaces)
 * Reserved for real actions; navigation keeps its own pill. The WebGL light is
 * only created while a button is near the viewport.
 */
const variants = {
  primary: {
    tint: primary,
    tintOpacity: 1,
    textColor: background,
    lineColor: background,
    baseColor: primary,
    intensity: 2,
    idleIntensity: 0.5,
  },
  secondary: {
    tint: foreground,
    tintOpacity: 0,
    textColor: foreground,
    lineColor: primary,
    baseColor: foreground,
    intensity: 2.2,
    idleIntensity: 0.4,
  },
  ink: {
    tint: foreground,
    tintOpacity: 1,
    textColor: background,
    lineColor: primary,
    baseColor: foreground,
    intensity: 2.2,
    idleIntensity: 0.4,
  },
  onDark: {
    tint: background,
    tintOpacity: 0.06,
    textColor: background,
    lineColor: primary,
    baseColor: background,
    intensity: 2.2,
    idleIntensity: 0.45,
  },
} satisfies Record<string, Partial<SpecularButtonProps>>

export type CtaVariant = keyof typeof variants

type CtaProps = Omit<SpecularButtonProps, keyof (typeof variants)['primary']> & {
  variant?: CtaVariant
  /** Show the diagonal arrow used across the site. */
  arrow?: boolean
}

export default function Cta({ variant = 'primary', arrow = true, size = 'md', children, ...rest }: CtaProps) {
  return (
    <SpecularButton
      size={size}
      radius={40}
      shineSize={0}
      shineFade={34}
      thickness={1.2}
      glow={1}
      followMouse
      proximity={250}
      {...variants[variant]}
      {...rest}
    >
      {children}
      {arrow && <Arrow />}
    </SpecularButton>
  )
}
