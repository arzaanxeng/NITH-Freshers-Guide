import React from 'react'
import { ArrowRight, Award, Layers } from 'lucide-react'
import { Domain } from '../../data/types'

interface DomainCardProps {
  domain: Domain
}

export const DomainCard: React.FC<DomainCardProps> = ({ domain }) => {
  // Each category owns a colour: software = sky, hardware = mint, specialized = coral
  const tone = { software: 'tone-sky', hardware: 'tone-mint', specialized: 'tone-coral' }[domain.category] ?? 'tone-lav'

  return (
    <a
      href={`/domain/${domain.id}`}
      className={`card-level-2 domain-card ${tone} rounded-xl p-5 card-shadow-hover flex flex-col justify-between group`}
    >
      <div>
        {/* Top bar */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="chip">
            {domain.category}
          </span>
          <span className="text-xs font-mono text-[var(--text-muted)]">
            {domain.difficulty}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-display font-bold text-lg text-[var(--text-primary)] group-hover:text-[var(--t-ink)] transition-colors leading-tight">
          {domain.name}
        </h3>

        {/* Short Description */}
        <p className="text-[0.9375rem] text-[var(--text-body)] mt-2 leading-relaxed">
          {domain.shortDescription}
        </p>

        {/* Key Info Pills */}
        <div className="mt-4 pt-3 border-t border-dashed border-[var(--border-color)] space-y-1.5 text-[0.9375rem] text-[var(--text-body)]">
          <div className="flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5 shrink-0 text-[var(--t-ink)]" />
            <span className="break-words">Good for: {domain.goodFor.slice(0, 3).join(', ')}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 shrink-0 text-[var(--t-ink)]" />
            <span className="break-words">Tech: {domain.coreTechnologies.map(t => t.name).slice(0, 4).join(', ')}</span>
          </div>
        </div>
      </div>

      {/* Footer link */}
      <div className="mt-4 pt-3 border-t border-dashed border-[var(--border-color)] flex items-center justify-between text-sm font-bold text-[var(--t-ink)]">
        <span>Explore Roadmap & Resources</span>
        <ArrowRight className="w-7 h-7 p-1.5 rounded-full bg-[var(--t-bg)] transform group-hover:translate-x-1 transition-transform" />
      </div>
    </a>
  )
}
