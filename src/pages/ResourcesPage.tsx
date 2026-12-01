import { useEffect, useRef, useState } from 'react'
import { BookOpen, Grid2X2, List, Search } from 'lucide-react'
import { allResources } from '../data/resources'
import { allDomains } from '../data/domains'
import { ResourceCard } from '../components/cards/ResourceCard'
import { resourceLanguage, resourceTypes } from '../utils/resourceMetadata'
import { useSavedGuide } from '../utils/useSavedGuide'
import { useQueryState } from '../utils/useQueryState'

const resourceById = new Map(allResources.map(resource => [resource.id, resource]))
const availableTypes = [...new Set(allResources.map(resource => resource.type))]
const availableLanguages = [...new Set(allResources.map(resourceLanguage).filter(language => language !== undefined))]
const domains = new Map(allDomains.map(domain => [domain.id, domain.name]))
const defaults = { domain: 'all', type: 'all', level: 'all', language: 'all', q: '' }

const selectors = [
  { key: 'domain', label: 'Domain', options: allDomains.map(domain => [domain.id, domain.name]) },
  { key: 'level', label: 'Difficulty', options: [['beginner', 'Beginner'], ['intermediate', 'Intermediate'], ['advanced', 'Advanced']] },
  { key: 'type', label: 'Format', options: availableTypes.map(type => [type, resourceTypes[type]]) },
  { key: 'language', label: 'Language', options: [...availableLanguages.map(language => [language, language]), ['unknown', 'Unspecified']] },
] as const

export function ResourcesPage() {
  const [filters, setFilters] = useQueryState({ ...defaults, view: 'all', layout: 'grid' })
  const { bookmarks, recent } = useSavedGuide()
  const [feedback, setFeedback] = useState('')
  const feedbackTimer = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => () => clearTimeout(feedbackTimer.current), [])
  const view = filters.view === 'saved' || filters.view === 'recent' ? filters.view : 'all'
  const layout = filters.layout === 'list' ? 'list' : 'grid'
  const savedResources = bookmarks.map(id => resourceById.get(id)).filter(resource => resource !== undefined)
  const collection = view === 'all' ? allResources : view === 'saved' ? savedResources
    : recent.map(id => resourceById.get(id)).filter(resource => resource !== undefined)
  const words = filters.q.trim().toLowerCase().split(/\s+/).filter(Boolean)

  const filtered = collection.filter(resource => {
    const language = resourceLanguage(resource) ?? 'unknown'
    const search = [resource.title, resource.creator, resource.topic, resource.description, domains.get(resource.domain), language === 'unknown' ? '' : language, ...(resource.tags ?? [])].join(' ').toLowerCase()
    return (filters.domain === 'all' || filters.domain === resource.domain)
      && (filters.level === 'all' || filters.level === resource.level)
      && (filters.type === 'all' || filters.type === resource.type)
      && (filters.language === 'all' || filters.language === language)
      && words.every(word => search.includes(word))
  })
  const hasFilters = selectors.some(({ key }) => filters[key] !== 'all') || Boolean(filters.q)
  const heading = view === 'saved' ? 'Saved resources' : view === 'recent' ? 'Recently viewed' : 'Curated technical resources'

  const onBookmark = (message: string) => {
    setFeedback(message)
    clearTimeout(feedbackTimer.current)
    feedbackTimer.current = setTimeout(() => setFeedback(''), 2200)
    if (view === 'saved' && document.activeElement instanceof HTMLElement) {
      const card = document.activeElement.closest('article')
      const adjacent = card?.nextElementSibling ?? card?.previousElementSibling
      const target = adjacent?.querySelector<HTMLButtonElement>('.resource-bookmark')
        ?? document.querySelector<HTMLAnchorElement>('.library-tabs [aria-current="page"]')
      requestAnimationFrame(() => target?.focus({ preventScroll: true }))
    }
  }

  return (
    <div className="editorial-shell py-8 space-y-6">
      <div className="catalog-heading" data-tone="mint">
        <p className="eyebrow">Learning library</p>
        <h1>{heading}</h1>
        <p>{view === 'saved' ? 'Your bookmarks, kept on this device for your next study session.'
          : view === 'recent' ? 'Pick up a resource you opened on this device.'
          : 'Find tutorials, official documentation and practice material for your domain and experience level.'}</p>
      </div>
      <nav className="collection-tabs library-tabs" aria-label="Resource collections">
        {([['all', 'All resources'], ['saved', `Saved (${savedResources.length})`], ['recent', 'Recently viewed']] as const).map(([id, label]) => {
          const params = new URLSearchParams()
          if (id !== 'all') params.set('view', id)
          if (layout === 'list') params.set('layout', layout)
          const href = params.size ? `/resources?${params}` : '/resources'
          return <a href={href} key={id} aria-current={view === id ? 'page' : undefined}>{label}</a>
        })}
      </nav>

      <div className="library-filters">
        <label className="library-search"><span className="sr-only">Search resources</span><Search size={18} />
          <input type="search" value={filters.q} onChange={event => setFilters({ q: event.target.value })} placeholder="Search titles, topics or creators" />
        </label>
        {selectors.map(({ key, label, options }) => (
          <label className="library-select" key={key}>{label}
            <select value={filters[key]} onChange={event => setFilters({ [key]: event.target.value })}>
              <option value="all">Any {label.toLowerCase()}</option>
              {options.map(([value, name]) => <option key={value} value={value}>{name}</option>)}
            </select>
          </label>
        ))}
      </div>

      <div className="library-results-bar">
        <span aria-live="polite">{filtered.length} of {collection.length} resources</span>
        <div>
          {hasFilters && <button type="button" className="text-link" onClick={() => setFilters(defaults)}>Clear filters</button>}
          <div className="library-layout-toggle" role="group" aria-label="Resource layout">
            <button type="button" className="icon-button" aria-label="Grid view" aria-pressed={layout === 'grid'} onClick={() => setFilters({ layout: 'grid' })}><Grid2X2 size={17} /></button>
            <button type="button" className="icon-button" aria-label="List view" aria-pressed={layout === 'list'} onClick={() => setFilters({ layout: 'list' })}><List size={17} /></button>
          </div>
        </div>
      </div>
      <div className="library-feedback" role="status">{feedback}</div>
      {filtered.length ? (
        <div className={`library-results library-${layout}`}>
          {filtered.map(resource => <ResourceCard key={resource.id} resource={resource} onBookmark={onBookmark} />)}
        </div>
      ) : (
        <div className="card-level-2 p-8 text-center text-[var(--text-muted)]">
          <BookOpen size={22} className="mx-auto mb-2" />
          <p>{collection.length ? 'No resources match these filters.'
            : view === 'saved' ? 'Bookmark resources to find them here.' : 'Open a resource to see it here.'}</p>
        </div>
      )}
    </div>
  )
}
