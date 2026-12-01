import { ArrowRight, ArrowUpRight, Bookmark, ListChecks, Map } from 'lucide-react'
import { allDomains } from '../../data/domains'
import { allResources } from '../../data/resources'
import { goalRoadmaps } from '../../data/roadmaps'
import { checklistProgress, roadmapPhaseId } from '../../utils/guideProgress'
import { getSavedChecklistItems } from '../../utils/storage'
import { toggleInterest, useSavedGuide } from '../../utils/useSavedGuide'

const interests = [
  { id: 'web-development', label: 'Build websites' },
  { id: 'ai-ml', label: 'Explore AI & data' },
  { id: 'dsa-cp', label: 'Practise problem-solving' },
  { id: 'electronics-embedded', label: 'Build with electronics' },
  { id: 'robotics', label: 'Explore robotics' },
  { id: 'open-source', label: 'Contribute to open source' },
].filter(interest => allDomains.some(domain => domain.id === interest.id))

export function ContinueJourney() {
  const { bookmarks, recent, completed } = useSavedGuide()
  const { count, total, nextItem, stage } = checklistProgress(getSavedChecklistItems())
  const savedCount = allResources.filter(resource => bookmarks.includes(resource.id)).length
  const lastResource = recent.map(id => allResources.find(resource => resource.id === id)).find(Boolean)
  const roadmap = goalRoadmaps.find(path => path.phases.some(phase => completed.includes(roadmapPhaseId(path.id, phase.phase)))
    && path.phases.some(phase => !completed.includes(roadmapPhaseId(path.id, phase.phase))))
  const nextPhase = roadmap?.phases.find(phase => !completed.includes(roadmapPhaseId(roadmap.id, phase.phase)))
  const activeDomain = allDomains.find(domain => domain.roadmapSteps.some(step => completed.includes(`domain:${domain.id}:${step.step}`))
    && domain.roadmapSteps.some(step => !completed.includes(`domain:${domain.id}:${step.step}`)))

  return (
    <section className="editorial-shell journey-section" aria-labelledby="continue-heading">
      <div className="journey-heading">
        <h2 id="continue-heading">Continue your journey</h2>
        <p>{count || completed.length || savedCount || lastResource ? 'Pick up where you left off on this device.' : 'Make your first move. Your progress will appear here.'}</p>
      </div>
      <div className="journey-links cycle">
        <a href={stage && nextItem ? `/checklists#${nextItem.id}` : '/checklists'}>
          <ListChecks size={19} /><span><strong>{nextItem?.label ?? 'Review your checklist'}</strong><small>{count} of {total} checklist actions complete</small></span><ArrowRight size={16} />
        </a>
        {roadmap && nextPhase ? (
          <a href={`/roadmaps?roadmap=${roadmap.id}&milestone=${nextPhase.phase}#milestone-detail`}>
            <Map size={19} /><span><strong>{nextPhase.name}</strong><small>Next in {roadmap.title}</small></span><ArrowRight size={16} />
          </a>
        ) : activeDomain && (
          <a href={`/domain/${activeDomain.id}#roadmap`}>
            <Map size={19} /><span><strong>{activeDomain.name}</strong><small>Continue your domain roadmap</small></span><ArrowRight size={16} />
          </a>
        )}
        {savedCount > 0 && <a href="/resources?view=saved"><Bookmark size={19} /><span><strong>Saved resources</strong><small>{savedCount} bookmarked</small></span><ArrowRight size={16} /></a>}
        {lastResource && <a href="/resources?view=recent"><ArrowUpRight size={19} /><span><strong>{lastResource.title}</strong><small>Recently viewed</small></span><ArrowRight size={16} /></a>}
      </div>
    </section>
  )
}

export function InterestPicker() {
  const { interests: selected } = useSavedGuide()
  const recommendations = interests.filter(interest => selected.includes(interest.id))
    .map(interest => allDomains.find(domain => domain.id === interest.id))
    .filter(domain => domain !== undefined)

  return (
    <section className="home-section interest-band" id="start" aria-labelledby="quick-start">
      <div className="editorial-shell">
      <div className="interest-panel">
      <div className="interest-intro">
        <p className="eyebrow">Quick start</p>
        <h2 id="quick-start">What would you like to build?</h2>
        <p>Select interests to find guides and learning paths from the catalogue.</p>
        <div className="interest-options cycle" role="group" aria-label="Your interests">
          {interests.map(interest => (
            <button type="button" key={interest.id} className="quiet-control" aria-pressed={selected.includes(interest.id)} onClick={() => toggleInterest(interest.id)}>
              {interest.label}
            </button>
          ))}
        </div>
      </div>
      <div className="interest-results">
        <p className="eyebrow" aria-live="polite">{recommendations.length ? `${recommendations.length} suggested ${recommendations.length === 1 ? 'path' : 'paths'}` : 'Explore at your own pace'}</p>
        {!recommendations.length ? (
          <div className="interest-link-list">
            <a href="/explore">Explore learning domains <ArrowUpRight size={17} /></a>
            <a href="/roadmaps">Browse goal-based roadmaps <ArrowUpRight size={17} /></a>
            <a href="/resources">Browse the resource library <ArrowUpRight size={17} /></a>
          </div>
        ) : recommendations.map(domain => {
          const roadmap = goalRoadmaps.find(path => path.domainId === domain.id)
          return (
            <div key={domain.id} className="interest-recommendation">
              <h3><a href={`/domain/${domain.id}`}>{domain.name} <ArrowUpRight size={15} /></a></h3>
              <p>{domain.shortDescription}</p>
              {roadmap && <a className="text-link" href={`/roadmaps?roadmap=${roadmap.id}`}>Open goal roadmap <ArrowRight size={15} /></a>}
            </div>
          )
        })}
      </div>
      </div>
      </div>
    </section>
  )
}
