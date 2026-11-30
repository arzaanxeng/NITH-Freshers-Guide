import React from 'react'
import { ShieldAlert, Quote, CheckCircle2, AlertTriangle } from 'lucide-react'
import { RealityPrinciple } from '../../data/types'

interface RealityCardProps {
  principle: RealityPrinciple
}

export const RealityCard: React.FC<RealityCardProps> = ({ principle }) => {
  return (
    <div className="card-level-1 rounded-xl p-6 space-y-4">
      {/* Title & Category */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="px-2 py-0.5 text-[0.75rem] font-mono font-bold uppercase rounded bg-[var(--accent-subtle)] text-[var(--accent-text)] border border-[var(--accent-border)]">
            {principle.category}
          </span>
          <h3 className="font-display font-bold text-xl text-[var(--text-primary)] mt-2 leading-tight">
            {principle.title}
          </h3>
          <p className="font-mono text-sm text-[var(--accent-text)] font-semibold mt-1">
            {principle.tagline}
          </p>
        </div>
        <div className="w-10 h-10 rounded-full bg-[var(--surface-secondary)] flex items-center justify-center flex-shrink-0 text-[var(--text-primary)]">
          <ShieldAlert className="w-5 h-5 text-[var(--accent-text)]" />
        </div>
      </div>

      {/* Senior Quote */}
      <div className="bg-[var(--surface-secondary)]/60 border-l-4 border-[var(--accent-fill)] p-4 rounded-r-lg">
        <div className="flex gap-2">
          <Quote className="w-4 h-4 text-[var(--accent-text)] flex-shrink-0 mt-0.5" />
          <p className="text-base italic text-[var(--text-primary)] leading-relaxed">
            "{principle.seniorQuote}"
          </p>
        </div>
      </div>

      {/* Trap vs Reality Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-base pt-2">
        <div className="bg-[var(--accent-subtle)] border border-[var(--accent-border)] p-3.5 rounded-lg text-[var(--warning-text)]">
          <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-xs mb-1.5">
            <AlertTriangle className="w-3.5 h-3.5 text-[var(--accent-text)]" />
            The Common Trap
          </div>
          <p className="leading-relaxed text-[var(--warning-text)]">{principle.theTrap}</p>
        </div>

        <div className="bg-[var(--accent-subtle)] border border-[var(--accent-border)] p-3.5 rounded-lg text-[var(--accent-text)]">
          <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-xs mb-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-text)]" />
            The Senior Truth
          </div>
          <p className="leading-relaxed text-[var(--accent-text)]">{principle.theReality}</p>
        </div>
      </div>

      {/* Actionable Advice */}
      <div className="bg-[var(--text-primary)] text-[var(--surface-primary)] p-4 rounded-lg text-base font-sans flex items-start gap-2">
        <span className="font-mono text-xs font-bold uppercase bg-[var(--accent-fill)] text-[var(--surface-primary)] px-1.5 py-0.5 rounded flex-shrink-0 mt-0.5">
          Action Item
        </span>
        <p className="leading-relaxed">{principle.actionableAdvice}</p>
      </div>
    </div>
  )
}
