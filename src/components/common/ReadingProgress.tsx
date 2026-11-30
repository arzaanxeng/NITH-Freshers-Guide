import { useEffect, useRef } from 'react'

export function ReadingProgress({ article }: { article: HTMLElement | null }) {
  const progress = useRef<HTMLProgressElement>(null)

  useEffect(() => {
    if (!article) return
    let frame = 0
    const measure = () => {
      frame = 0
      const bounds = article.getBoundingClientRect()
      const distance = Math.max(1, bounds.height - window.innerHeight)
      if (progress.current) progress.current.value = Math.min(1, Math.max(0, -bounds.top / distance))
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(measure) }
    const resize = new ResizeObserver(schedule)
    resize.observe(article)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    schedule()
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [article])

  return <progress ref={progress} className="reading-progress no-print" value={0} max={1} aria-label="Reading progress" />
}
