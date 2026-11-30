import { useEffect, useState } from 'react'

interface GuideSection {
  id: string
  label: string
}

export function GuideContents({ sections }: { sections: GuideSection[] }) {
  const [active, setActive] = useState(sections[0]?.id)

  useEffect(() => {
    let frame = 0
    const headings = sections.map(({ id }) => document.getElementById(id)).filter(element => element !== null)
    const measure = () => {
      frame = 0
      const current = headings.findLast(element => element.getBoundingClientRect().top <= 148)
      setActive(current?.id ?? headings[0]?.id)
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(measure) }
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    schedule()
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [sections])

  return (
    <nav className="guide-contents no-print" aria-label="On this page">
      <p className="eyebrow">On this page</p>
      <ul>
        {sections.map(({ id, label }) => (
          <li key={id}><a href={`#${id}`} aria-current={id === active ? 'location' : undefined}>{label}</a></li>
        ))}
      </ul>
    </nav>
  )
}
