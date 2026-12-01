import { useRef } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Clock, List, Route } from 'lucide-react'
import { getDomainById } from '../data/domains'
import { allResources } from '../data/resources'
import { goalRoadmaps } from '../data/roadmaps'
import type { GoalRoadmap, RoadmapPhase } from '../data/types'
import { GuideContents } from '../components/common/GuideContents'
import { LearningProgress, LearningStage } from '../components/common/LearningStage'
import { roadmapPhaseId } from '../utils/guideProgress'
import { recordResourceVisit, toggleStage, useSavedGuide } from '../utils/useSavedGuide'
import { useQueryState } from '../utils/useQueryState'

const resourcesById = new Map(allResources.map(resource => [resource.id, resource]))

function PhaseDetails({ roadmap, phase }: { roadmap: GoalRoadmap; phase: RoadmapPhase }) {
  const resources = (phase.resourceIds ?? []).map(id => resourcesById.get(id)).filter(resource => resource !== undefined)
  return (
    <div className="phase-details">
      <p>{phase.summary}</p>
      <div>
        <h3>What to learn</h3>
        <ul className="phase-topics">{phase.topics.map(topic => <li key={topic}>{topic}</li>)}</ul>
      </div>
      <div className="phase-project">
        <h3>Milestone project</h3>
        <p>{phase.milestoneProject}</p>
      </div>
      <div>
        <h3>Pitfalls to avoid</h3>
        <ul className="phase-pitfalls">{phase.pitfallsToAvoid.map(pitfall => <li key={pitfall}>{pitfall}</li>)}</ul>
      </div>
      <div className="phase-resources">
        {resources.length > 0 && <>
          <h3>Resources for this milestone</h3>
          <ul>{resources.map(resource => (
            <li key={resource.id}>
              <a className="text-link" href={resource.url} target="_blank" rel="noopener noreferrer"
                onClick={() => recordResourceVisit(resource.id)}
                onAuxClick={event => { if (event.button === 1) recordResourceVisit(resource.id) }}>{resource.title} <ArrowUpRight size={14} /></a>
            </li>
          ))}</ul>
        </>}
        <a className="text-link" href={`/resources?domain=${roadmap.domainId}`}>Browse resources for this domain <ArrowRight size={15} /></a>
      </div>
    </div>
  )
}

export function RoadmapsPage() {
  const [query, setQuery] = useQueryState({ roadmap: goalRoadmaps[0].id, milestone: '', view: 'map' })
  const { completed } = useSavedGuide()
  const detail = useRef<HTMLElement>(null)
  const roadmap = goalRoadmaps.find(path => path.id === query.roadmap) ?? goalRoadmaps[0]
  const domain = getDomainById(roadmap.domainId)
  const isComplete = (phase: RoadmapPhase) => completed.includes(roadmapPhaseId(roadmap.id, phase.phase))
  const next = roadmap.phases.find(phase => !isComplete(phase))
  const selected = roadmap.phases.find(phase => String(phase.phase) === query.milestone)
    ?? next ?? roadmap.phases[roadmap.phases.length - 1]
  const legacyAnchor = window.location.hash.startsWith('#phase-') || window.location.hash === '#roadmap-overview'
  const list = query.view === 'list' || (legacyAnchor && query.view !== 'visual')
  const ids = roadmap.phases.map(phase => roadmapPhaseId(roadmap.id, phase.phase))

  const openMilestone = (phase: RoadmapPhase) => {
    setQuery({ milestone: String(phase.phase) })
    if (!window.matchMedia('(max-width: 47rem)').matches) return
    requestAnimationFrame(() => {
      detail.current?.focus({ preventScroll: true })
      detail.current?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
    })
  }

  return (
    <div className="editorial-shell roadmap-page py-8 space-y-6">
      <div className="catalog-heading" data-tone="lav">
        <p className="eyebrow">Learning paths</p>
        <h1>Roadmaps with a goal</h1>
        <p>Choose a goal and follow the milestones at your own pace. Progress is saved on this device.</p>
      </div>

      <div className="collection-tabs roadmap-tabs" role="group" aria-label="Learning roadmaps">
        {goalRoadmaps.map(path => (
          <button type="button" key={path.id} onClick={() => setQuery({ roadmap: path.id, milestone: '' })} aria-pressed={path.id === roadmap.id}>{path.title}</button>
        ))}
      </div>
      <label className="library-select roadmap-select">
        Learning roadmap
        <select value={roadmap.id} onChange={event => setQuery({ roadmap: event.target.value, milestone: '' })}>
          {goalRoadmaps.map(path => <option key={path.id} value={path.id}>{path.title}</option>)}
        </select>
      </label>

      <section className="roadmap-overview" id="roadmap-overview" aria-labelledby="roadmap-title">
        <div>
          <p className="eyebrow">{roadmap.targetRole} <span>· <Clock size={13} /> {roadmap.duration}</span></p>
          <h2 id="roadmap-title">{roadmap.title}</h2>
          <p>{roadmap.description}</p>
          {domain && <details className="roadmap-prerequisites">
            <summary>Prerequisites from the domain guide</summary>
            <ul>{domain.prerequisites.map(prerequisite => <li key={prerequisite}>{prerequisite}</li>)}</ul>
            <a className="text-link" href={`/domain/${domain.id}#overview`}>Open domain guide <ArrowUpRight size={15} /></a>
          </details>}
        </div>
        <div className="roadmap-status">
          <LearningProgress ids={ids} />
          <div className="library-layout-toggle" role="group" aria-label="Roadmap layout">
            <button type="button" className="icon-button" aria-pressed={!list} onClick={() => setQuery({ view: legacyAnchor ? 'visual' : 'map' })}><Route size={16} /> Map</button>
            <button type="button" className="icon-button" aria-pressed={list} onClick={() => setQuery({ view: 'list' })}><List size={16} /> List</button>
          </div>
        </div>
      </section>

      {list ? (
        <div className="guide-layout" key={roadmap.id}>
          <GuideContents sections={[
            { id: 'roadmap-overview', label: 'Overview' },
            ...roadmap.phases.map(phase => ({ id: `phase-${phase.phase}`, label: phase.name })),
          ]} />
          <div className="min-w-0 space-y-2 cycle">
            {next && <a className="text-link" href={`#phase-${next.phase}`}>Next milestone: {next.name} <ArrowDown size={15} /></a>}
            {roadmap.phases.map(phase => (
              <LearningStage key={phase.phase} id={roadmapPhaseId(roadmap.id, phase.phase)}
                anchor={`phase-${phase.phase}`} label={String(phase.phase).padStart(2, '0')} title={phase.name} duration={phase.timeline}>
                <PhaseDetails roadmap={roadmap} phase={phase} />
              </LearningStage>
            ))}
          </div>
        </div>
      ) : (
        <div className="roadmap-map-layout">
          <section className="roadmap-map" aria-label="Milestone map">
            <div className="roadmap-map-heading">
              <p className="eyebrow">Learning sequence</p>
              {next ? (
                <button type="button" className="text-link" onClick={() => openMilestone(next)}>Next: {next.name} <ArrowRight size={15} /></button>
              ) : <span className="text-link"><Check size={15} /> All milestones complete</span>}
            </div>
            <ol className="milestone-track cycle">
              {roadmap.phases.map(phase => {
                const done = isComplete(phase)
                const state = done ? 'Complete' : phase === next ? 'Up next' : 'Not complete'
                return (
                  <li key={phase.phase}>
                    <button type="button" className="milestone-node" data-complete={done} aria-pressed={selected === phase}
                      aria-controls="milestone-detail" onClick={() => openMilestone(phase)}>
                      <span className="milestone-index">{done ? <Check size={16} aria-hidden="true" /> : String(phase.phase).padStart(2, '0')}</span>
                      <span className="milestone-name"><strong>{phase.name}</strong><small>{state} · {phase.timeline}</small></span>
                      <ArrowRight className="milestone-arrow" size={16} aria-hidden="true" />
                    </button>
                  </li>
                )
              })}
            </ol>
          </section>
          <article className="milestone-detail" id="milestone-detail" ref={detail} tabIndex={-1} aria-labelledby="milestone-title">
            <p className="eyebrow">Milestone {String(selected.phase).padStart(2, '0')} · {selected.timeline}</p>
            <h2 id="milestone-title">{selected.name}</h2>
            <PhaseDetails roadmap={roadmap} phase={selected} />
            <label className="stage-completion">
              <input type="checkbox" checked={isComplete(selected)} onChange={() => {
                if (!query.milestone) setQuery({ milestone: String(selected.phase) })
                toggleStage(roadmapPhaseId(roadmap.id, selected.phase))
              }} />
              Mark {selected.name} complete
            </label>
          </article>
        </div>
      )}
    </div>
  )
}
