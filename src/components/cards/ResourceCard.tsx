import React, { useEffect, useRef, useState } from 'react'
import { ExternalLink, Check, Copy, BookOpen, ShieldCheck, Clock, Bookmark } from 'lucide-react'
import { recordResourceVisit, toggleBookmark, useSavedGuide } from '../../utils/useSavedGuide'
import { Resource } from '../../data/types'

interface ResourceCardProps {
  resource: Resource
}

export const ResourceCard: React.FC<ResourceCardProps> = ({ resource }) => {
  const { bookmarks } = useSavedGuide()
  const saved = bookmarks.includes(resource.id)
  const [copied, setCopied] = useState(false)

  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])

  // Only claim success if the copy actually worked (it rejects on
  // non-HTTPS pages or when permission is denied).
  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(resource.url)
      setCopied(true)
    } catch {
      window.prompt('Copy this link:', resource.url)
      return
    }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 2000)
  }

  const getLevelBadgeColor = (level: string) => {
    switch (level) {
      case 'beginner':
        return 'bg-[var(--accent-subtle)] text-[var(--accent-text)] border-[var(--accent-border)]'
      case 'intermediate':
        return 'bg-[var(--blue-subtle)] text-[var(--blue-text)] border-[var(--blue-border)]'
      case 'advanced':
        return 'bg-[var(--accent-subtle)] text-[var(--accent-text)] border-[var(--accent-border)]'
      default:
        return 'bg-[var(--surface-secondary)] text-[var(--text-body)] border-[var(--border-color)]'
    }
  }

  const getTypeBadgeColor = (type: string) => {
    switch (type) {
      case 'youtube':
      case 'playlist':
        return 'bg-[var(--accent-subtle)] text-[var(--accent-text)] border-[var(--accent-border)]'
      case 'documentation':
        return 'bg-[var(--accent-subtle)] text-[var(--accent-text)] border-[var(--accent-border)]'
      case 'practice':
        return 'bg-[var(--amber-subtle)] text-[var(--amber-text)] border-[var(--amber-border)]'
      default:
        return 'bg-[var(--surface-secondary)] text-[var(--text-body)] border-[var(--border-color)]'
    }
  }

  return (
    <article className="resource-card card-level-2 p-5 card-shadow-hover flex min-w-0 flex-col justify-between relative group">
      <div>
        {/* Top Badges & Verification Indicator */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className={`px-2 py-0.5 text-[0.75rem] font-mono font-bold uppercase rounded border ${getTypeBadgeColor(resource.type)}`}>
              {resource.type}
            </span>
            <span className={`px-2 py-0.5 text-[0.75rem] font-mono font-bold uppercase rounded border ${getLevelBadgeColor(resource.level)}`}>
              {resource.level}
            </span>
            {resource.isPrimary && (
              <span className="flex items-center gap-1 px-2 py-0.5 text-[0.75rem] font-mono font-bold uppercase rounded bg-[var(--text-primary)] text-[var(--accent-on-ink)]">
                Primary
              </span>
            )}
          </div>

          <div className="resource-actions">
            <button type="button" className="icon-button" onClick={() => toggleBookmark(resource.id)}
              aria-label={`Bookmark ${resource.title}`} aria-pressed={saved} title={saved ? 'Remove bookmark' : 'Bookmark resource'}>
              <Bookmark size={17} fill={saved ? 'currentColor' : 'none'} />
            </button>
            <button
              onClick={handleCopyLink}
              className="p-1.5 rounded text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-secondary)] transition-colors"
              title="Copy link"
              aria-label={copied ? 'Link copied' : `Copy link to ${resource.title}`}
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[var(--accent-text)]" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {/* Creator Attribution */}
        <p className="font-mono text-xs text-[var(--accent-text)] font-semibold tracking-wide uppercase">
          {resource.creator}
        </p>

        {/* Title */}
        <h3 className="font-display font-bold text-base text-[var(--text-primary)] mt-1 leading-snug">
          {resource.title}
        </h3>

        {/* Description */}
        <p className="text-[0.9375rem] text-[var(--text-body)] mt-2 leading-relaxed">
          {resource.description}
        </p>

        {resource.duration && (
          <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-mono text-[var(--text-muted)]">
            <Clock className="w-3.5 h-3.5" /> {resource.duration}
          </p>
        )}

        {/* Tags */}
        {resource.tags && resource.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-3">
            {resource.tags.map((tag) => (
              <span key={tag} className="text-xs font-mono px-1.5 py-0.5 bg-[var(--surface-secondary)] text-[var(--text-body)] rounded">
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Footer Verification Badge & Action Buttons */}
      <div>
        {/* Verification Status (Section 19) */}
        <div className="mt-3 pt-2 flex items-center justify-between text-xs font-mono text-[var(--text-muted)]">
          <span className="flex items-center gap-1 text-[var(--accent-text)]">
            <ShieldCheck className="w-3 h-3" />
            {resource.official ? 'Official Reference Docs' : 'Verified Aug 2026'}
          </span>
        </div>

        <div className="pt-3 mt-2 border-t border-[var(--border-color)] flex items-center justify-between gap-2 flex-wrap">
          <a
            href={resource.url}
            onClick={() => recordResourceVisit(resource.id)}
            onAuxClick={(event) => { if (event.button === 1) recordResourceVisit(resource.id) }}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-sm font-semibold text-[var(--surface-primary)] bg-[var(--text-primary)] hover:bg-[var(--accent-fill)] hover:text-[var(--on-accent)] rounded-lg transition-colors"
          >
            Open Resource
            <ExternalLink className="w-3 h-3" />
          </a>

          {/* Skip the Docs button when it would just repeat the main link */}
          {resource.officialDocUrl && resource.officialDocUrl !== resource.url && (
            <a
              href={resource.officialDocUrl}
              onClick={() => recordResourceVisit(resource.id)}
              onAuxClick={(event) => { if (event.button === 1) recordResourceVisit(resource.id) }}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1 px-3 py-2.5 text-sm font-semibold text-[var(--text-primary)] bg-[var(--surface-secondary)] hover:bg-[var(--border-color)] border border-[var(--border-color)] rounded-lg transition-colors"
              title="Official Reference Documentation"
            >
              <BookOpen className="w-3 h-3 text-[var(--accent-text)]" />
              Docs
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
