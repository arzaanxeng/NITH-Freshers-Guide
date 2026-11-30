import type { ReactNode } from 'react'
import { ChevronDown } from 'lucide-react'
import { toggleStage, useSavedGuide } from '../../utils/useSavedGuide'

interface LearningStageProps {
  id: string
  anchor?: string
  label: string
  title: string
  duration?: string
  children: ReactNode
}

export function LearningStage({ id, anchor, label, title, duration, children }: LearningStageProps) {
  const { completed } = useSavedGuide()
  return (
    <details id={anchor} className="learning-stage">
      <summary>
        <span className="stage-number">{label}</span>
        <span className="stage-title">{title}
          {duration && <small>{duration}</small>}
        </span>
        {completed.includes(id) && <span className="stage-done">Complete</span>}
        <ChevronDown size={17} />
      </summary>
      <div className="stage-body">
        {children}
        <label className="stage-completion">
          <input type="checkbox" checked={completed.includes(id)} onChange={() => toggleStage(id)} />
          Mark {title} complete
        </label>
      </div>
    </details>
  )
}

export function LearningProgress({ ids }: { ids: string[] }) {
  const { completed } = useSavedGuide()
  const count = ids.filter(id => completed.includes(id)).length
  return (
    <div className="learning-progress">
      <span>{count} of {ids.length} stages complete</span>
      <progress aria-label="Learning progress" value={count} max={ids.length} />
    </div>
  )
}
