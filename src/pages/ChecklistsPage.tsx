import { useState } from 'react'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { GuideContents } from '../components/common/GuideContents'
import { firstYearFlowchartStages } from '../data/checklists'
import { getSavedChecklistItems, saveChecklistItem } from '../utils/storage'

const stages = firstYearFlowchartStages
const items = stages.flatMap(stage => stage.items)
const sections = stages.map(stage => ({ id: stage.id, label: stage.title }))

export function ChecklistsPage() {
  const [checked, setChecked] = useState(getSavedChecklistItems)
  const complete = items.filter(item => checked[item.id]).length

  return (
    <div className="editorial-shell py-8 space-y-8">
      <div className="catalog-heading">
        <p className="eyebrow">First-year field guide</p>
        <h1>Your first-year checklist</h1>
        <p>Work through nine stages, from setting up your tools to reflecting on what you’ve learned. Your progress is saved on this device.</p>
      </div>
      <div className="guide-layout">
        <GuideContents sections={sections} />
        <div className="min-w-0 space-y-4">
          <div className="learning-progress">
            <span aria-live="polite">{complete} of {items.length} actions complete</span>
            <progress value={complete} max={items.length} aria-label="Checklist progress" />
          </div>
          {stages.map((stage, index) => {
            const stageComplete = stage.items.filter(item => checked[item.id]).length
            const next = stages[index + 1]
            return (
              <details className="learning-stage" id={stage.id} key={stage.id} open={index === 0 || undefined}>
                <summary>
                  <span className="stage-number">{String(stage.stepNumber).padStart(2, '0')}</span>
                  <span className="stage-title">{stage.title}</span>
                  <span className="stage-done" aria-label={`${stageComplete} of ${stage.items.length} actions complete`}>{stageComplete}/{stage.items.length}</span>
                  <ChevronDown size={17} />
                </summary>
                <div className="stage-body">
                  <p className="reading">{stage.subtitle}</p>
                  <ul className="checklist-items">
                    {stage.items.map(item => (
                      <li key={item.id}>
                        <label>
                          <input type="checkbox" checked={Boolean(checked[item.id])} onChange={event => setChecked(saveChecklistItem(item.id, event.currentTarget.checked, checked))} />
                          <span>
                            <strong>{item.label}</strong>
                            {item.categoryTag && <small>{item.categoryTag}</small>}
                            {item.detail && <span className="checklist-detail">{item.detail}</span>}
                          </span>
                        </label>
                      </li>
                    ))}
                  </ul>
                  {next && <a className="text-link" href={`#${next.id}`}>Next: {next.title} <ArrowRight size={15} /></a>}
                </div>
              </details>
            )
          })}
        </div>
      </div>
    </div>
  )
}
