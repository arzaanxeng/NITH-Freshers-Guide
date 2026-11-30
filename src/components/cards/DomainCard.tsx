import React from 'react'
import { ArrowRight, Award, Layers } from 'lucide-react'
import { Domain } from '../../data/types'

interface DomainCardProps {
  domain: Domain
}

export const DomainCard: React.FC<DomainCardProps> = ({ domain }) => {
  const getCategoryBadge = (cat: string) => {
    switch (cat) {
      case 'software':
        return 'bg-[var(--blue-subtle)] text-[var(--blue-text)] border-[var(--blue-border)]'
      case 'hardware':
        return 'bg-[var(--accent-subtle)] text-[var(--accent-text)] border-[var(--accent-border)]'
      case 'specialized':
        return 'bg-[var(--amber-subtle)] text-[var(--amber-text)] border-[var(--amber-border)]'
      default:
        return 'bg-[var(--surface-secondary)] text-[var(--text-body)] border-[var(--border-color)]'
    }
  }

  return (
    <a
      href={`/domain/${domain.id}`}
      className="card-level-2 rounded-xl p-5 card-shadow-hover flex flex-col justify-between group"
    >
      <div>
        {/* Top bar */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className={`px-2 py-0.5 text-[0.75rem] font-mono font-bold uppercase rounded border ${getCategoryBadge(domain.category)}`}>
            {domain.category}
          </span>
          <span className="text-xs font-mono text-[var(--text-muted)]">
            {domain.difficulty}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-display font-bold text-lg text-[var(--text-primary)] group-hover:text-[var(--accent-fill)] transition-colors leading-tight">
          {domain.name}
        </h3>

        {/* Short Description */}
        <p className="text-[0.9375rem] text-[var(--text-body)] mt-2 leading-relaxed">
          {domain.shortDescription}
        </p>

        {/* Key Info Pills */}
        <div className="mt-4 pt-3 border-t border-[var(--border-color)] space-y-1.5 text-[0.9375rem] text-[var(--text-body)]">
          <div className="flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5 shrink-0 text-[var(--accent-text)]" />
            <span className="break-words">Good for: {domain.goodFor.slice(0, 3).join(', ')}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 shrink-0 text-[var(--blue-text)]" />
            <span className="break-words">Tech: {domain.coreTechnologies.map(t => t.name).slice(0, 4).join(', ')}</span>
          </div>
        </div>
      </div>

      {/* Footer link */}
      <div className="mt-4 pt-3 border-t border-[var(--border-color)] flex items-center justify-between text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-fill)]">
        <span>Explore Roadmap & Resources</span>
        <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
      </div>
    </a>
  )
}
