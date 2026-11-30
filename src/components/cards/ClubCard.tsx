import React from 'react'
import { Calendar, Award, Sparkles, CheckCircle, ShieldCheck } from 'lucide-react'
import { NithClub } from '../../data/types'

interface ClubCardProps {
  club: NithClub
}

export const ClubCard: React.FC<ClubCardProps> = ({ club }) => {
  const getTypeBadge = (type: string) => {
    switch (type) {
      case 'departmental_team':
        return 'bg-[var(--blue-subtle)] text-[var(--blue-text)] border-[var(--blue-border)]'
      case 'technical_society':
        return 'bg-[var(--accent-subtle)] text-[var(--accent-text)] border-[var(--accent-border)]'
      case 'annual_event':
        return 'bg-[var(--accent-subtle)] text-[var(--accent-text)] border-[var(--accent-border)]'
      default:
        return 'bg-[var(--surface-secondary)] text-[var(--text-body)] border-[var(--border-color)]'
    }
  }

  return (
    <div className="card-level-2 rounded-xl p-6 flex flex-col justify-between space-y-4">
      <div>
        {/* Type Badge & Department */}
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className={`px-2 py-0.5 text-[0.75rem] font-mono font-bold uppercase rounded border ${getTypeBadge(club.type)}`}>
            {club.type.replace('_', ' ')}
          </span>
          {club.department && (
            <span className="text-xs font-mono text-[var(--text-muted)]">
              {club.department}
            </span>
          )}
        </div>

        {/* Club Name */}
        <h3 className="font-display font-bold text-xl text-[var(--text-primary)] leading-snug">
          {club.name}
        </h3>
        {club.fullName && club.fullName !== club.name && (
          <p className="font-mono text-xs text-[var(--text-muted)] mt-0.5">{club.fullName}</p>
        )}

        {/* Description */}
        <p className="text-base text-[var(--text-body)] mt-3 leading-relaxed">
          {club.description}
        </p>

        {/* Focus Areas */}
        <div className="mt-4 pt-3 border-t border-[var(--border-color)]">
          <h4 className="font-mono text-xs font-bold uppercase text-[var(--text-primary)] mb-2 flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5 text-[var(--accent-text)]" />
            Core Focus Areas
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {club.focusAreas.map((area) => (
              <span key={area} className="px-2 py-0.5 text-xs font-mono bg-[var(--surface-secondary)] text-[var(--text-primary)] rounded border border-[var(--border-color)]">
                {area}
              </span>
            ))}
          </div>
        </div>

        {/* Key Events */}
        {club.keyEvents && club.keyEvents.length > 0 && (
          <div className="mt-3">
            <h4 className="font-mono text-xs font-bold uppercase text-[var(--text-primary)] mb-1 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[var(--accent-text)]" />
              Major Fest & Event Roles
            </h4>
            <ul className="text-[0.9375rem] text-[var(--text-body)] space-y-1.5 pl-1">
              {club.keyEvents.map((evt) => (
                <li key={evt} className="flex items-center gap-1.5">
                  <CheckCircle className="w-3 h-3 text-[var(--accent-text)] flex-shrink-0" />
                  <span>{evt}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* How to join & Senior Tip & Verification Badge */}
      <div className="space-y-2 pt-3 border-t border-[var(--border-color)] text-sm">
        <div className="bg-[var(--surface-secondary)]/50 p-3 rounded-lg border border-[var(--border-color)]">
          <span className="font-mono text-xs font-bold uppercase text-[var(--text-primary)] block mb-0.5">
            How to Join
          </span>
          <p className="text-[var(--text-body)]">{club.howToJoin}</p>
        </div>

        <div className="bg-[var(--accent-subtle)] p-3 rounded-lg border border-[var(--accent-border)]">
          <span className="font-mono text-xs font-bold uppercase text-[var(--accent-text)] flex items-center gap-1 mb-0.5">
            <Sparkles className="w-3 h-3" /> Senior Insight
          </span>
          <p className="text-[var(--warning-text)]">{club.seniorTip}</p>
        </div>

        {/* Subtle Verification Indicator (Section 22) */}
        <div className="flex items-center justify-between text-xs font-mono text-[var(--text-muted)] pt-1">
          <span className="flex items-center gap-1 text-[var(--accent-text)]">
            <ShieldCheck className="w-3 h-3" /> OFFICIAL SOURCE • Verified Aug 2026
          </span>
        </div>
      </div>
    </div>
  )
}
