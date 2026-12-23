import { brand } from '../lib/brand'

/** The identity symbol: a thick unfilled ring crossed by a Saturn ring at the brand angle. */
export default function Symbol({ className = '', ring = 'currentColor', orbit = brand.colors.primary }: { className?: string; ring?: string; orbit?: string }) {
  const r = 60
  const stroke = r * brand.ringStroke
  return (
    <svg viewBox="0 0 240 240" className={className} aria-hidden>
      <path d="M 18 120 A 102 30 0 0 1 222 120" fill="none" stroke={orbit} strokeWidth="5" strokeLinecap="round" transform={`rotate(${-brand.orbitAngle} 120 120)`} />
      <circle cx="120" cy="120" r={r - stroke / 2} fill="none" stroke={ring} strokeWidth={stroke} />
      <path d="M 222 120 A 102 30 0 0 1 18 120" fill="none" stroke={orbit} strokeWidth="5" strokeLinecap="round" transform={`rotate(${-brand.orbitAngle} 120 120)`} />
    </svg>
  )
}
