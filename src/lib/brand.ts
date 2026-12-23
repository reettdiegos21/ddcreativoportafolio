/**
 * BEYOND THE CIRCLE — system constants.
 * Every orbit, ring and tilted element derives from these values so the
 * visual language stays coherent across CSS, SVG, WebGL and Canvas.
 */
export const brand = {
  colors: {
    background: '#fbfaf8',
    primary: '#f54703',
    foreground: '#1b1b1b',
  },
  /** Saturn's axial tilt: the single angle used by every inclined orbit or ring. */
  orbitAngle: 26.7,
  /** Saturn's ring-to-body proportion: outer ring diameter = body diameter × 2.3. */
  ringRatio: 2.3,
  /** Stroke thickness of the identity ring relative to its radius (thick, never decorative). */
  ringStroke: 0.17,
  /** Background orbit lines (1px) and active orbit lines (1.5px). */
  orbit: {
    line: 'rgb(27 27 27 / 0.12)',
    lineOnDark: 'rgb(251 250 248 / 0.12)',
    width: 1,
    activeWidth: 1.5,
  },
} as const

/** Eclipse light cycle: tones derived from the identity palette (mirrored in index.css). */
export const eclipse = {
  void: '#0f0e0d',
  graphite: '#2a2826',
  ember: '#7a2300',
  glow: '#ff8a4c',
  paper: '#efebe4',
  stone: '#d9d4cc',
  /** Hero wordmark: orange → paper → orange, a light sweeping across the letters. */
  nameGradient: ['#f54703', '#fbfaf8', '#f54703'],
} as const

/** Orb presets: same component, palette tuned per surface. */
export const orbPresets = {
  /*
   * Light surfaces use the shader's emissive mode (black = transparent) with
   * standard premultiplied output, so only clean orange light is drawn over
   * the page's real paper.
   */
  light: {
    colors: [brand.colors.primary, brand.colors.primary, brand.colors.primary] as [string, string, string],
    backgroundColor: '#000000',
    surface: 'light' as const,
  },
  /** Night surfaces: paper highlight travelling an orange corona. */
  dark: {
    colors: [brand.colors.background, brand.colors.primary, brand.colors.primary] as [string, string, string],
    backgroundColor: brand.colors.foreground,
  },
}

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false)
