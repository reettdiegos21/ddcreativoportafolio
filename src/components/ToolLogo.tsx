import type { ToolId } from '../data/profile'

// Official app marks (Adobe badge colors, Figma, WordPress, CapCut), drawn as inline SVG.
const adobe: Record<string, { bg: string; fg: string; label: string }> = {
  ps: { bg: '#001E36', fg: '#31A8FF', label: 'Ps' },
  ai: { bg: '#330000', fg: '#FF9A00', label: 'Ai' },
  ae: { bg: '#00005B', fg: '#9999FF', label: 'Ae' },
  me: { bg: '#00005B', fg: '#9999FF', label: 'Me' },
  id: { bg: '#49021F', fg: '#FF3366', label: 'Id' },
  xd: { bg: '#470137', fg: '#FF61F6', label: 'Xd' },
}

export default function ToolLogo({ id, size = 64 }: { id: ToolId; size?: number }) {
  const a = adobe[id]
  if (a) {
    return (
      <svg width={size} height={size * 0.975} viewBox="0 0 80 78" aria-hidden>
        <rect width="80" height="78" rx="16" fill={a.bg} />
        <text x="40" y="51" textAnchor="middle" fill={a.fg} fontFamily="Montserrat, sans-serif" fontWeight="600" fontSize="34" letterSpacing="-1">
          {a.label}
        </text>
      </svg>
    )
  }
  if (id === 'figma') {
    return (
      <svg width={size * 0.67} height={size} viewBox="0 0 38 57" aria-hidden>
        <path fill="#1ABCFE" d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" />
        <path fill="#0ACF83" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" />
        <path fill="#FF7262" d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" />
        <path fill="#F24E1E" d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" />
        <path fill="#A259FF" d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" />
      </svg>
    )
  }
  if (id === 'wp') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden>
        <circle cx="32" cy="32" r="30" fill="#21759B" />
        <circle cx="32" cy="32" r="25.5" fill="none" stroke="#fff" strokeWidth="2.5" />
        <text x="32" y="44" textAnchor="middle" fill="#fff" fontFamily="Georgia, serif" fontWeight="700" fontSize="34">
          W
        </text>
      </svg>
    )
  }
  // CapCut
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden>
      <rect width="64" height="64" rx="15" fill="#000" />
      <path d="M14 22l18 10-18 10V22z" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinejoin="round" />
      <path d="M50 22L32 32l18 10V22z" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinejoin="round" />
      <path d="M14 22h36M14 42h36" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" />
    </svg>
  )
}
