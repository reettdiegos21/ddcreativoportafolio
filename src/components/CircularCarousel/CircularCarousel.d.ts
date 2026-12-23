import type { CSSProperties, MutableRefObject, ReactElement } from 'react'

export type CircularCarouselItem = {
  src: string
  alt?: string
  title?: string
  subtitle?: string
}

export type CircularCarouselControl = {
  /** Move by n slides (positive = next). */
  step: (delta: number) => void
  /** Center a slide by index. */
  focus: (index: number) => void
}

export type CircularCarouselProps<T extends CircularCarouselItem = CircularCarouselItem> = {
  items?: T[]
  preset?: 'cylinder' | 'orbit' | 'wheel' | 'panorama'
  intro?: 'assemble' | 'rise' | 'spin' | 'none'
  cardWidth?: number
  aspectRatio?: number
  gap?: number
  curve?: number
  tilt?: number
  perspective?: number
  autoplay?: 'drift' | 'step' | 'off'
  speed?: number
  interval?: number
  direction?: 'left' | 'right'
  draggable?: boolean
  momentum?: number
  snap?: boolean
  pauseOnHover?: boolean
  focusOnClick?: boolean
  parallax?: number
  stretch?: number
  depthFade?: number
  fadeColor?: string
  innerShade?: number
  cornerRadius?: number
  captions?: boolean
  onChange?: (index: number) => void
  onItemClick?: (item: T, index: number) => void
  ariaLabel?: string
  controlRef?: MutableRefObject<CircularCarouselControl | null>
  className?: string
  style?: CSSProperties
}

declare function CircularCarousel<T extends CircularCarouselItem>(props: CircularCarouselProps<T>): ReactElement
export default CircularCarousel
