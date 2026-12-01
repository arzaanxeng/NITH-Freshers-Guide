import { useState } from 'react'
import { ArrowDown, ArrowRight, Check, ChevronDown } from 'lucide-react'
import { GuideContents } from '../components/common/GuideContents'
import { firstYearFlowchartStages } from '../data/checklists'
import { checklistProgress } from '../utils/guideProgress'
import { getSavedChecklistItems, saveChecklistItem } from '../utils/storage'

const stages = firstYearFlowchartStages
const sections = stages.map(stage => ({ id: stage.id, label: stage.title }))

export function ChecklistsPage() {
  const [checked, setChecked] = useState(getSavedChecklistItems)
  const [hideCompleted, setHideCompleted] = useState(false)
  const { count, total, nextItem, stage: nextStage } = checklistProgress(checked)
  const percentage = Math.round(count * 100 / total)

  return (
    <div className="editorial-shell py-8 space-y-7">
      <div className="catalog-heading" data-tone="butter">
        <p className="eyebrow">First-year field guide</p>
        <h1>Your first-year checklist</h1>
        <p>Work through nine stages, from setting up your tools to reflecting on what you’ve learned. Your progress is saved on this device.</p>
      </div>

      <section className="checklist-overview" aria-label="Your progress">
        <div className="checklist-progress">
          <p className="eyebrow">Your progress</p>
          <p className="checklist-percent">{percentage}<span>%</span></p>
          <progress value={count} max={total} aria-label="Checklist progress" />
          <p aria-live="polite">{count} of {total} actions complete</p>
        </div>
        <div className="checklist-next">
          <p className="eyebrow">{nextItem ? `Up next · ${nextStage?.title}` : 'First-year checklist complete'}</p>
          <h2>{nextItem?.label ?? 'You completed every action.'}</h2>
          {nextItem?.detail && <p>{nextItem.detail}</p>}
          {nextItem && <a className="text-link" href={`#${nextItem.id}`}>Go to this action <ArrowDown size={16} /></a>}
        </div>
      </section>

      <div className="guide-layout">
        <GuideContents sections={sections} />
        <div className="min-w-0 space-y-3 cycle">
          <div className="checklist-controls">
            <h2>Milestones</h2>
            <label><input type="checkbox" checked={hideCompleted} onChange={event => setHideCompleted(event.target.checked)} /> Hide completed tasks</label>
          </div>
          {stages.map((stage, index) => {
            const stageComplete = stage.items.filter(item => checked[item.id]).length
            const done = stageComplete === stage.items.length
            const visibleItems = stage.items.filter(item => !hideCompleted || !checked[item.id])
            const next = stages[index + 1]
            return (
              <details className="learning-stage checklist-stage" id={stage.id} key={stage.id} open={index === 0 || undefined} data-complete={done}>
                <summary>
                  <span className="stage-number">{done ? <Check size={15} aria-hidden="true" /> : String(stage.stepNumber).padStart(2, '0')}</span>
                  <span className="stage-title">{stage.title}</span>
                  <span className="stage-done">{done ? 'Complete' : `${stageComplete}/${stage.items.length}`}</span>
                  <ChevronDown size={17} />
                </summary>
                <div className="stage-body">
                  <p className="reading">{stage.subtitle}</p>
                  <ul className="checklist-items">
                    {visibleItems.map(item => (
                      <li key={item.id} id={item.id} data-checklist-action data-checked={Boolean(checked[item.id])}>
                        <label>
                          <input type="checkbox" checked={Boolean(checked[item.id])} onChange={event => {
                            if (event.currentTarget.checked && hideCompleted) {
                              const details = event.currentTarget.closest('details')
                              const nextInput = event.currentTarget.closest('li')?.nextElementSibling?.querySelector('input')
                              const focusTarget = nextInput ?? details?.querySelector('summary')
                              requestAnimationFrame(() => focusTarget?.focus())
                            }
                            setChecked(saveChecklistItem(item.id, event.currentTarget.checked, checked))
                          }} />
                          <span>
                            <strong>{item.label}</strong>
                            {item.categoryTag && <small>{item.categoryTag}</small>}
                            {item.detail && <span className="checklist-detail">{item.detail}</span>}
                          </span>
                        </label>
                      </li>
                    ))}
                  </ul>
                  {!visibleItems.length && <p className="checklist-detail mb-3">All actions in this milestone are complete.</p>}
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
