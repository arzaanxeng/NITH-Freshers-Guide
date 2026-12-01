import React from 'react'
import { realityPrinciples } from '../data/realityCheck'
import { RealityCard } from '../components/cards/RealityCard'

export const RealityCheckPage: React.FC = () => {
  return (
    <div className="editorial-shell py-8 space-y-8">
      <div className="catalog-heading" data-tone="coral">
        <p className="eyebrow">Reality check</p>
        <h1>What seniors wish they knew</h1>
        <p className="reading">
          Direct, honest advice from senior students. Avoid tutorial hell, certificate traps, trending tech hype, and false LinkedIn metrics.
        </p>
      </div>

      {/* Quick Senior Direct Statements Banner */}
      <div className="bg-[var(--surface-secondary)] border border-[var(--border-color)] rounded-xl p-5 text-[var(--text-primary)] space-y-2">
        <span className="font-mono text-sm font-bold uppercase tracking-wider text-[var(--accent-text)] block mb-2">
          Direct Senior Statements:
        </span>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 text-base text-[var(--text-body)]">
          <div>• Don't learn eight domains at once.</div>
          <div>• Certificates do not replace projects.</div>
          <div>• Tutorial completion is not skill.</div>
          <div>• You don't need to chase every AI trend.</div>
          <div>• Build before collecting another playlist.</div>
          <div>• CGPA and skills are not mutually exclusive.</div>
          <div>• Your first project will probably be bad. Build it anyway.</div>
        </div>
      </div>

      {/* Reality Cards List */}
      <div className="space-y-8">
        {realityPrinciples.map((principle) => (
          <RealityCard key={principle.id} principle={principle} />
        ))}
      </div>
    </div>
  )
}
