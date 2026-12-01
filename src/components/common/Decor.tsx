import type { SVGProps } from 'react'

// Purely decorative shapes used across the visual identity.
// Every shape is aria-hidden and takes its colour from CSS (currentColor or a
// CSS variable), so it follows the light and dark themes.

type SvgProps = SVGProps<SVGSVGElement>

export function Cloud(props: SvgProps) {
  return (
    <svg viewBox="0 0 320 200" fill="currentColor" aria-hidden="true" focusable="false" {...props}>
      <circle cx="92" cy="122" r="60" />
      <circle cx="160" cy="80" r="76" />
      <circle cx="238" cy="120" r="58" />
      <circle cx="160" cy="142" r="56" />
      <rect x="40" y="128" width="240" height="62" rx="31" />
    </svg>
  )
}

export function Sparkle(props: SvgProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" {...props}>
      <path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12C7 11 11 7 12 0Z" />
    </svg>
  )
}

/** A soft curved edge placed along the bottom of a section. Its colour is the colour of whatever comes next. */
export function WaveDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`wave-divider ${className}`} aria-hidden="true">
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none" focusable="false">
        <path d="M0 58C120 22 250 88 390 52s250-30 390 6 280 40 420-2c90-26 190-18 240 4V120H0Z" />
      </svg>
    </div>
  )
}
