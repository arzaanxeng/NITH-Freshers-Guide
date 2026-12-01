import React, { useState } from 'react'
import { Users, AlertCircle, Sparkles } from 'lucide-react'
import { nithClubs, nithDisclaimer, seniorSurvivalTips } from '../data/nith'
import { ClubCard } from '../components/cards/ClubCard'

export const NithEcosystemPage: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState<string>('all')

  const filteredClubs = nithClubs.filter((c) => {
    if (selectedTab === 'all') return true
    return c.type === selectedTab
  })

  return (
    <div className="editorial-shell py-8 space-y-8">
      <div className="catalog-heading" data-tone="pink">
        <p className="eyebrow">Campus life</p>
        <h1>The NIT Hamirpur ecosystem</h1>
        <p className="reading">
          An introduction to Nimbus departmental teams, student technical societies, major campus hackathons, and practical campus survival tips.
        </p>
      </div>

      {/* Grounding Disclaimer Banner */}
      <div className="bg-[var(--amber-subtle)] border border-[var(--amber-border)] rounded-xl p-4 flex items-start gap-3 text-xs text-[var(--amber-text)]">
        <AlertCircle className="w-4 h-4 text-[var(--amber-text)] flex-shrink-0 mt-0.5" />
        <div>
          <span className="font-mono font-bold uppercase block mb-0.5">Check official sources for current details</span>
          <p>{nithDisclaimer}</p>
        </div>
      </div>

      {/* Senior Survival Tips Section */}
      <div className="space-y-4">
        <h2 className="font-display font-bold text-2xl text-[var(--text-primary)] flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-[var(--accent-text)]" />
          Senior Campus Survival Tips
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 cycle">
          {seniorSurvivalTips.map((tip, idx) => (
            <div key={idx} className="card-level-2 rounded-xl p-5 space-y-1">
              <h3 className="font-display font-bold text-base text-[var(--text-primary)]">{tip.title}</h3>
              <p className="text-base text-[var(--text-body)] leading-relaxed">{tip.tip}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-4 border-b border-[var(--border-color)] pb-3">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-[var(--blue-text)]" />
            <h2 className="font-display font-bold text-2xl text-[var(--text-primary)]">
              Technical Teams & Societies
            </h2>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap text-sm font-mono">
            {[
              { id: 'all', label: 'All Bodies' },
              { id: 'departmental_team', label: 'Nimbus Dept Teams' },
              { id: 'technical_society', label: 'Technical Societies' },
              { id: 'annual_event', label: 'Annual Fests' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedTab(tab.id)}
                aria-pressed={selectedTab === tab.id}
                className={`px-4 py-1.5 rounded-full font-bold transition-all ${
                  selectedTab === tab.id
                    ? 'bg-[var(--accent-fill)] text-[var(--on-accent)] shadow-sm'
                    : 'bg-[var(--surface-secondary)] text-[var(--text-body)] hover:bg-[var(--accent-subtle)] hover:text-[var(--accent-text)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Club Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredClubs.map((club) => (
            <ClubCard key={club.id} club={club} />
          ))}
        </div>
      </div>
    </div>
  )
}
