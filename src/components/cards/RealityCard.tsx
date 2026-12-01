import React from 'react'
import { ShieldAlert, Quote, CheckCircle2, AlertTriangle } from 'lucide-react'
import { RealityPrinciple } from '../../data/types'

interface RealityCardProps {
  principle: RealityPrinciple
}

export const RealityCard: React.FC<RealityCardProps> = ({ principle }) => {
  return (
    <div className="card-level-1 tone-coral rounded-xl p-6 space-y-4" style={{ boxShadow: 'var(--shadow-sm), inset 0 5px 0 var(--t-solid)' }}>
      {/* Title & Category */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="chip">
            {principle.category}
          </span>
          <h3 className="font-display font-bold text-xl text-[var(--text-primary)] mt-2 leading-tight">
            {principle.title}
          </h3>
          <p className="font-mono text-sm text-[var(--t-ink)] font-semibold mt-1">
            {principle.tagline}
          </p>
        </div>
        <div className="w-11 h-11 rounded-2xl bg-[var(--t-bg)] flex items-center justify-center flex-shrink-0">
          <ShieldAlert className="w-5 h-5 text-[var(--t-ink)]" />
        </div>
      </div>

      {/* Senior Quote */}
      <div className="bg-[var(--lav-bg)] border-l-4 border-[var(--lav-solid)] p-4 rounded-r-2xl">
        <div className="flex gap-2">
          <Quote className="w-4 h-4 text-[var(--lav-ink)] flex-shrink-0 mt-0.5" />
          <p className="text-base italic text-[var(--text-primary)] leading-relaxed">
            "{principle.seniorQuote}"
          </p>
        </div>
      </div>

      {/* Trap vs Reality Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-base pt-2">
        <div className="bg-[var(--coral-bg)] border border-[var(--coral-line)] p-3.5 rounded-2xl text-[var(--coral-ink)]">
          <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-xs mb-1.5">
            <AlertTriangle className="w-3.5 h-3.5 text-[var(--coral-ink)]" />
            The Common Trap
          </div>
          <p className="leading-relaxed text-[var(--coral-ink)]">{principle.theTrap}</p>
        </div>

        <div className="bg-[var(--mint-bg)] border border-[var(--mint-line)] p-3.5 rounded-2xl text-[var(--mint-ink)]">
          <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-xs mb-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-[var(--mint-ink)]" />
            The Senior Truth
          </div>
          <p className="leading-relaxed text-[var(--mint-ink)]">{principle.theReality}</p>
        </div>
      </div>

      {/* Actionable Advice */}
      <div className="bg-[var(--footer-bg)] text-[var(--footer-text)] p-4 rounded-2xl text-base font-sans flex items-start gap-2">
        <span className="font-mono text-xs font-bold uppercase bg-[var(--butter-solid)] text-[#3a2a00] px-2 py-0.5 rounded-full flex-shrink-0 mt-0.5">
          Action Item
        </span>
        <p className="leading-relaxed">{principle.actionableAdvice}</p>
      </div>
    </div>
  )
}
