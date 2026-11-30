import React from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Award,
  AlertTriangle,
  BookOpen,
  Clock,
  ExternalLink,
  Sparkles,
  CheckCircle2,
  Code,
  Layers,
  ShieldAlert,
  Workflow,
  Hammer,
} from 'lucide-react'
import { allDomains, getDomainById } from '../data/domains'
import { getResourcesByDomain } from '../data/resources'
import { LearningProgress, LearningStage } from '../components/common/LearningStage'
import { GuideContents } from '../components/common/GuideContents'
import { ResourceCard } from '../components/cards/ResourceCard'

interface DomainDetailPageProps {
  domainId: string
}

const SECTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'warning', label: "Don't start if…" },
  { id: 'technologies', label: 'Technologies' },
  { id: 'roadmap', label: 'Roadmap' },
  { id: 'resources', label: 'Resources' },
  { id: 'projects', label: 'Projects' },
]

export const DomainDetailPage: React.FC<DomainDetailPageProps> = ({ domainId }) => {
  const domain = getDomainById(domainId)
  const resources = getResourcesByDomain(domainId)

  if (!domain) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-4">
        <span className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent-text)]">Domain not found</span>
        <h1 className="font-display font-bold text-3xl text-[var(--text-primary)]">There's no domain called "{domainId}"</h1>
        <p className="text-base text-[var(--text-body)]">It may have been renamed. Pick one from the catalog:</p>
        <a href="/explore" className="inline-flex items-center gap-2 mt-2 px-4 py-2.5 bg-[var(--text-primary)] hover:bg-[var(--accent-fill)] hover:text-[var(--on-accent)] text-[var(--surface-primary)] rounded-lg text-sm font-semibold transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Domain Catalog
        </a>
      </div>
    )
  }

  const index = allDomains.findIndex((d) => d.id === domain.id)
  const prev = index > 0 ? allDomains[index - 1] : null
  const next = index < allDomains.length - 1 ? allDomains[index + 1] : null

  return (
    <div className="editorial-shell py-8">
      <a href="/explore" className="inline-flex items-center gap-1.5 text-sm font-mono text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors mb-6">
        <ArrowLeft className="w-4 h-4" /> Back to Domain Catalog
      </a>

      <div className="guide-layout">
        <GuideContents sections={SECTIONS} />

        <div className="min-w-0 space-y-14">
          {/* Header Banner */}
          <section id="overview" className="domain-overview space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 text-xs font-mono font-bold uppercase rounded bg-[var(--text-primary)] text-[var(--surface-primary)]">
                  {domain.category}
                </span>
                <span className="px-2.5 py-0.5 text-xs font-mono font-bold uppercase rounded bg-[var(--surface-secondary)] text-[var(--text-primary)] border border-[var(--border-color)]">
                  {domain.difficulty} Level
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-sm font-mono text-[var(--text-muted)]">
                <Workflow className="w-4 h-4 text-[var(--accent-text)]" />
                <span>Sequential Learning Path</span>
              </div>
            </div>

            <h1 className="article-title">{domain.name}</h1>

            {domain.timeline && (
              <p className="flex items-start gap-2 text-sm font-mono font-semibold text-[var(--accent-text)] bg-[var(--accent-subtle)] border border-[var(--accent-border)] rounded-lg px-3 py-2 w-fit max-w-full">
                <Clock className="w-4 h-4 flex-shrink-0 mt-0.5" /> <span>Typical timeline: {domain.timeline}</span>
              </p>
            )}

            <p className="text-lg text-[var(--text-body)] leading-8 reading">{domain.fullDescription}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-5 border-t border-[var(--border-color)]">
              <div>
                <h2 className="font-mono text-sm font-bold uppercase text-[var(--text-primary)] mb-3 flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-[var(--accent-text)]" /> What Is This Good For?
                </h2>
                <div className="flex flex-wrap gap-2">
                  {domain.goodFor.map((gf) => (
                    <span key={gf} className="px-3 py-1 text-sm bg-[var(--accent-subtle)] text-[var(--accent-text)] border border-[var(--accent-border)] rounded-md font-medium">
                      {gf}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="font-mono text-sm font-bold uppercase text-[var(--text-primary)] mb-3 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[var(--blue-text)]" /> Prerequisites Before Starting
                </h2>
                <ul className="space-y-1.5 text-base text-[var(--text-body)] list-disc pl-5 leading-relaxed">
                  {domain.prerequisites.map((prereq, i) => (
                    <li key={i}>{prereq}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Don't Start If... */}
          <section id="warning" className="bg-[var(--accent-subtle)] border border-[var(--accent-border)] rounded-xl p-6 space-y-4">
            <div className="flex items-start gap-2">
              <ShieldAlert className="w-5 h-5 flex-shrink-0 mt-1 text-[var(--accent-text)]" />
              <h2 className="font-display font-bold text-xl text-[var(--warning-text)]">
                Don't start {domain.name} if… <span className="font-normal text-base">(honest senior warning)</span>
              </h2>
            </div>
            <ul className="space-y-3 text-base text-[var(--warning-text)] leading-relaxed">
              {domain.dontStartIf.map((warning, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <AlertTriangle className="w-4 h-4 text-[var(--accent-text)] flex-shrink-0 mt-1" />
                  <span>{warning}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Core Technologies */}
          <section id="technologies" className="space-y-5">
            <div className="flex items-center gap-2">
              <Layers className="w-5 h-5 text-[var(--blue-text)]" />
              <h2 className="font-display font-bold text-2xl text-[var(--text-primary)]">What Do I Actually Need?</h2>
            </div>
            <p className="text-base text-[var(--text-muted)] -mt-2">Technologies to learn, with official documentation.</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {domain.coreTechnologies.map((tech) => (
                <div key={tech.name} className="card-level-2 rounded-xl p-5 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display font-bold text-base text-[var(--text-primary)]">{tech.name}</h3>
                    <p className="text-[0.9375rem] text-[var(--text-body)] mt-1.5 leading-relaxed">{tech.description}</p>
                  </div>
                  {tech.docUrl && (
                    <div className="mt-3 pt-3 border-t border-[var(--border-color)]">
                      <a
                        href={tech.docUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-mono font-semibold text-[var(--accent-text)] hover:underline"
                      >
                        Official Reference Docs <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Sequential Roadmap */}
          <section id="roadmap" className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Code className="w-5 h-5 text-[var(--accent-text)]" />
                <h2 className="font-display font-bold text-2xl text-[var(--text-primary)]">Sequential Workflow Roadmap</h2>
              </div>
              <a href="/roadmaps" className="text-sm font-mono text-[var(--accent-text)] hover:underline">
                View All Roadmaps →
              </a>
            </div>

            <LearningProgress ids={domain.roadmapSteps.map(step => `domain:${domain.id}:${step.step}`)} />
            <ol className="space-y-2">
              {domain.roadmapSteps.map(step => (
                <li key={step.step}>
                  <LearningStage id={`domain:${domain.id}:${step.step}`} label={String(step.step).padStart(2, '0')} title={step.title} duration={step.duration}>
                    <div className="flex flex-wrap gap-1.5">
                      {step.topics.map(topic => <span key={topic} className="px-2.5 py-1 text-xs font-mono bg-[var(--blue-subtle)] text-[var(--blue-text)] rounded">{topic}</span>)}
                    </div>
                    <p className="mt-3"><strong>Key milestone</strong> · {step.keyMilestone}</p>
                  </LearningStage>
                </li>
              ))}
            </ol>
          </section>

          {/* Resources */}
          <section id="resources" className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[var(--accent-text)]" />
                <h2 className="font-display font-bold text-2xl text-[var(--text-primary)]">Curated Verified Resources</h2>
              </div>
              <span className="font-mono text-sm text-[var(--text-muted)]">{resources.length} verified links</span>
            </div>

            {domain.primaryCreatorSpotlight && (
              <div className="bg-[var(--accent-subtle)] border border-[var(--accent-border)] rounded-xl p-5 flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-[var(--accent-text)] flex-shrink-0 mt-0.5" />
                <div className="space-y-1.5">
                  <span className="font-mono font-bold uppercase text-[var(--accent-text)] text-xs">Recommended Creator Spotlight</span>
                  <h3 className="font-display font-bold text-base text-[var(--text-primary)]">{domain.primaryCreatorSpotlight.name}</h3>
                  <p className="text-base text-[var(--text-body)] leading-relaxed">{domain.primaryCreatorSpotlight.reason}</p>
                  <p className="font-mono text-sm text-[var(--warning-text)] pt-1">👉 Recommended start: {domain.primaryCreatorSpotlight.recommendedStart}</p>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {resources.map((resource) => (
                <ResourceCard key={resource.id} resource={resource} />
              ))}
            </div>
          </section>

          {/* Projects */}
          <section id="projects" className="space-y-5">
            <div className="flex items-center gap-2">
              <Hammer className="w-5 h-5 text-[var(--amber-text)]" />
              <h2 className="font-display font-bold text-2xl text-[var(--text-primary)]">Realistic Projects to Build</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {domain.projectIdeas.map((project, idx) => (
                <div key={idx} className="card-level-2 rounded-xl p-5 flex flex-col justify-between">
                  <div>
                    <span className="px-2 py-0.5 text-xs font-mono uppercase font-bold bg-[var(--surface-secondary)] text-[var(--text-primary)] rounded">
                      {project.level} Project
                    </span>
                    <h3 className="font-display font-bold text-lg text-[var(--text-primary)] mt-2">{project.title}</h3>
                    <p className="text-[0.9375rem] text-[var(--text-body)] mt-2 leading-relaxed">{project.description}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[var(--border-color)]">
                    <span className="font-mono text-xs uppercase text-[var(--text-muted)] block mb-1.5">Stack</span>
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span key={tech} className="px-2 py-0.5 text-xs font-mono bg-[var(--surface-secondary)] text-[var(--text-primary)] rounded">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Previous / next domain */}
          <nav aria-label="Other domains" className="no-print grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-[var(--border-color)]">
            {prev ? (
              <a href={`/domain/${prev.id}`} className="card-level-2 card-shadow-hover rounded-xl p-4 block group">
                <span className="font-mono text-xs uppercase text-[var(--text-muted)] flex items-center gap-1">
                  <ArrowLeft className="w-3.5 h-3.5" /> Previous domain
                </span>
                <span className="font-display font-bold text-base text-[var(--text-primary)] group-hover:text-[var(--accent-fill)] mt-1 block">{prev.name}</span>
              </a>
            ) : (
              <span />
            )}
            {next && (
              <a href={`/domain/${next.id}`} className="card-level-2 card-shadow-hover rounded-xl p-4 block group sm:text-right">
                <span className="font-mono text-xs uppercase text-[var(--text-muted)] flex items-center gap-1 sm:justify-end">
                  Next domain <ArrowRight className="w-3.5 h-3.5" />
                </span>
                <span className="font-display font-bold text-base text-[var(--text-primary)] group-hover:text-[var(--accent-fill)] mt-1 block">{next.name}</span>
              </a>
            )}
          </nav>
        </div>
      </div>
    </div>
  )
}
