import React from 'react'
import { AlertTriangle, ArrowRight, Target, Clock } from 'lucide-react'
import { goalRoadmaps } from '../data/roadmaps'
import { GuideContents } from '../components/common/GuideContents'
import { LearningProgress, LearningStage } from '../components/common/LearningStage'
import { useQueryState } from '../utils/useQueryState'

export const RoadmapsPage: React.FC = () => {
  // ?roadmap=<id> in the URL: shareable, and search results can deep-link to a roadmap
  const [query, setQuery] = useQueryState({ roadmap: goalRoadmaps[0].id })
  const setSelectedRoadmapId = (id: string) => setQuery({ roadmap: id })
  // An unknown ?roadmap= value falls back to the first roadmap, and the tab highlight follows
  const currentRoadmap = goalRoadmaps.find((r) => r.id === query.roadmap) || goalRoadmaps[0]
  const selectedRoadmapId = currentRoadmap.id

  return (
    <div className="editorial-shell py-8 space-y-8">
      <div className="catalog-heading">
        <p className="eyebrow">Learning paths</p>
        <h1>Roadmaps with a goal</h1>
        <p>Pick a goal and work through its milestones at your own pace. Your progress is saved on this device.</p>
      </div>

      {/* Roadmap Switcher Tabs */}
      <div className="collection-tabs" role="group" aria-label="Learning roadmaps">
        {goalRoadmaps.map((rm) => {
          const isSelected = rm.id === selectedRoadmapId
          return (
            <button
              key={rm.id}
              onClick={() => setSelectedRoadmapId(rm.id)}
              aria-pressed={isSelected}
            >
              {rm.title}
            </button>
          )
        })}
      </div>

      <div key={selectedRoadmapId} className="guide-layout">
        <GuideContents sections={[
          { id: 'roadmap-overview', label: 'Overview' },
          ...currentRoadmap.phases.map(phase => ({ id: `phase-${phase.phase}`, label: phase.name })),
        ]} />
        <div className="min-w-0 space-y-6">
          {/* Top Info */}
          <div id="roadmap-overview" className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[var(--border-color)]">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="px-2.5 py-0.5 text-[0.75rem] font-mono font-bold uppercase rounded bg-[var(--blue-subtle)] text-[var(--blue-text)]">
                  {currentRoadmap.targetRole}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-mono text-[var(--text-muted)]">
                  <Clock className="w-3.5 h-3.5" /> {currentRoadmap.duration}
                </span>
              </div>
              <h2 className="font-display font-bold text-2xl text-[var(--text-primary)]">
                {currentRoadmap.title}
              </h2>
              <p className="text-base text-[var(--text-body)] mt-2 leading-relaxed max-w-2xl">
                {currentRoadmap.description}
              </p>
            </div>

            <a
              href={`/domain/${currentRoadmap.domainId}`}
              className="px-4 py-2 bg-[var(--text-primary)] hover:bg-[var(--accent-fill)] hover:text-[var(--on-accent)] text-[var(--surface-primary)] text-xs font-mono font-semibold rounded-lg transition-colors flex-shrink-0 flex items-center gap-1.5"
            >
              Explore Domain Page <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <LearningProgress ids={currentRoadmap.phases.map(phase => `roadmap:${currentRoadmap.id}:${phase.phase}`)} />
          <div className="space-y-2">
            {currentRoadmap.phases.map(phase => (
              <LearningStage key={phase.phase} id={`roadmap:${currentRoadmap.id}:${phase.phase}`}
                anchor={`phase-${phase.phase}`} label={String(phase.phase).padStart(2, '0')} title={phase.name} duration={phase.timeline}>
                <p className="text-base text-[var(--text-body)] leading-relaxed mb-4 reading">
                    {phase.summary}
                  </p>

                  {/* Topics Pills */}
                  <div className="mb-4">
                    <span className="font-mono text-[0.75rem] uppercase font-bold text-[var(--text-muted)] block mb-1.5">
                      Step Topics:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {phase.topics.map((t) => (
                        <span key={t} className="px-2.5 py-1 text-xs font-mono bg-[var(--surface-secondary)] border border-[var(--border-color)] text-[var(--text-primary)] rounded-md font-medium">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Milestone & Pitfalls */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-3 border-t border-[var(--border-color)] text-sm">
                    <div className="bg-[var(--accent-subtle)] border border-[var(--accent-border)] p-3.5 rounded-lg text-[var(--accent-text)]">
                      <span className="font-mono font-bold uppercase text-[0.75rem] flex items-center gap-1 mb-0.5">
                        <Target className="w-3.5 h-3.5 text-[var(--accent-text)]" /> Key Milestone Project
                      </span>
                      <p className="text-[var(--text-primary)] font-medium">{phase.milestoneProject}</p>
                    </div>

                    <div className="bg-[var(--accent-subtle)] border border-[var(--accent-border)] p-3.5 rounded-lg text-[var(--warning-text)]">
                      <span className="font-mono font-bold uppercase text-[0.75rem] flex items-center gap-1 mb-0.5">
                        <AlertTriangle className="w-3.5 h-3.5 text-[var(--accent-text)]" /> Pitfalls to Avoid
                      </span>
                      <ul className="text-[var(--warning-text)] list-disc pl-4 space-y-0.5">{phase.pitfallsToAvoid.map((p) => <li key={p}>{p}</li>)}</ul>
                    </div>
                  </div>
              </LearningStage>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
