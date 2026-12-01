import { useId, useRef, useState, useEffect } from 'react'
import { ArrowUpRight, Bookmark, Check, Copy } from 'lucide-react'
import type { Resource } from '../../data/types'
import { resourceLanguage, resourceTypes } from '../../utils/resourceMetadata'
import { recordResourceVisit, toggleBookmark, useSavedGuide } from '../../utils/useSavedGuide'

interface ResourceCardProps {
  resource: Resource
  onBookmark?: (message: string) => void
}

export function ResourceCard({ resource, onBookmark }: ResourceCardProps) {
  const { bookmarks } = useSavedGuide()
  const saved = bookmarks.includes(resource.id)
  const [feedback, setFeedback] = useState('')
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const headingId = useId()
  const language = resourceLanguage(resource)
  useEffect(() => () => clearTimeout(timer.current), [])

  const announce = (message: string) => {
    setFeedback(message)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setFeedback(''), 2200)
  }

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(resource.url)
      announce('Link copied')
    } catch {
      window.prompt('Copy this link:', resource.url)
    }
  }

  const toggleSave = () => {
    const message = saved ? 'Removed from saved resources' : 'Saved to your resources'
    toggleBookmark(resource.id)
    if (onBookmark) onBookmark(`${message}: ${resource.title}`)
    else announce(message)
  }

  const openResource = () => recordResourceVisit(resource.id)

  return (
    <article className="resource-card refined-resource" data-level={resource.level} aria-labelledby={headingId}>
      <div className="resource-copy">
        <p className="resource-format">{resourceTypes[resource.type]} <span aria-hidden="true">·</span> {resource.level}{language && ` · ${language}`}</p>
        <h3 id={headingId}>
          <a href={resource.url} target="_blank" rel="noopener noreferrer" onClick={openResource}
            onAuxClick={event => { if (event.button === 1) openResource() }}>
            {resource.title} <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </h3>
        {resource.isPrimary && (
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-text)]">
            <Check size={13} aria-hidden="true" />
            Core learning resource
          </span>
        )}
        <p className="resource-description">{resource.description}</p>
      </div>
      <div className="resource-footer">
        <p>{resource.creator}{resource.duration && ` · ${resource.duration}`}{resource.official && ' · Official reference'}</p>
        {resource.officialDocUrl && resource.officialDocUrl !== resource.url && (
          <a href={resource.officialDocUrl} target="_blank" rel="noopener noreferrer" onClick={openResource}
            onAuxClick={event => { if (event.button === 1) openResource() }}>Official docs <ArrowUpRight size={13} /></a>
        )}
        <button type="button" className="resource-copy-link" onClick={copyLink} aria-label={`Copy link to ${resource.title}`} title="Copy link">
          {feedback === 'Link copied' ? <Check size={15} /> : <Copy size={15} />}
        </button>
      </div>
      <button type="button" className="icon-button resource-bookmark" onClick={toggleSave}
        aria-label={`Bookmark ${resource.title}`} aria-pressed={saved} title={saved ? 'Remove bookmark' : 'Bookmark resource'}>
        <Bookmark size={18} fill={saved ? 'currentColor' : 'none'} />
      </button>
      <span className="resource-feedback" role="status">{feedback}</span>
    </article>
  )
}
