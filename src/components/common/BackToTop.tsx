import React, { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

export const BackToTop: React.FC = () => {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 800)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!visible) return null

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}
      aria-label="Back to top"
      className="no-print fixed bottom-5 right-5 z-30 w-11 h-11 rounded-full bg-[var(--accent-fill)] text-[var(--on-accent)] hover:-translate-y-1 shadow-lg flex items-center justify-center transition-transform"
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  )
}
