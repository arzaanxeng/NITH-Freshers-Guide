import React from 'react'
import { Search, Filter, BookOpen } from 'lucide-react'
import { allResources } from '../data/resources'
import { allDomains } from '../data/domains'
import { ResourceCard } from '../components/cards/ResourceCard'
import { useSavedGuide } from '../utils/useSavedGuide'
import { useQueryState } from '../utils/useQueryState'

// Derived from the data so every resource type is filterable (the old
// hard-coded list omitted 'blog', leaving that resource unreachable by format).
const TYPE_LABELS: Record<string, string> = {
  youtube: 'YouTube Video',
  playlist: 'YouTube Playlist',
  documentation: 'Official Documentation',
  practice: 'Practice Platform',
  course: 'Free Course',
  github: 'GitHub Repository',
  blog: 'Blog / Article',
  project: 'Project',
}
const availableTypes = Array.from(new Set(allResources.map((r) => r.type)))

export const ResourcesPage: React.FC = () => {
  const [filters, setFilters, resetFilters] = useQueryState({ domain: 'all', type: 'all', level: 'all', q: '', view: 'all' })
  const { bookmarks, recent } = useSavedGuide()
  const view = ['saved', 'recent'].includes(filters.view) ? filters.view : 'all'
  const displayedIds = view === 'saved' ? bookmarks : recent
  const collection = view === 'all' ? allResources : displayedIds.flatMap(id => {
    const resource = allResources.find(entry => entry.id === id)
    return resource ? [resource] : []
  })
  const selectedDomain = filters.domain
  const selectedType = filters.type
  const selectedLevel = filters.level
  const searchQuery = filters.q
  const setSelectedDomain = (v: string) => setFilters({ domain: v })
  const setSelectedType = (v: string) => setFilters({ type: v })
  const setSelectedLevel = (v: string) => setFilters({ level: v })
  const setSearchQuery = (v: string) => setFilters({ q: v })

  const filteredResources = collection.filter((res) => {
    const matchesDomain = selectedDomain === 'all' || res.domain === selectedDomain
    const matchesType = selectedType === 'all' || res.type === selectedType
    const matchesLevel = selectedLevel === 'all' || res.level === selectedLevel
    const query = searchQuery.trim().toLowerCase()
    const matchesSearch =
      query === '' ||
      res.title.toLowerCase().includes(query) ||
      res.creator.toLowerCase().includes(query) ||
      res.topic.toLowerCase().includes(query) ||
      (res.tags && res.tags.some((t) => t.toLowerCase().includes(query)))

    return matchesDomain && matchesType && matchesLevel && matchesSearch
  })

  return (
    <div className="editorial-shell py-8 space-y-8">
      <div className="catalog-heading">
        <p className="eyebrow">Learning library</p>
        <h1>Curated technical resources</h1>
        <p>Find tutorials, official documentation and practice material for your domain and experience level.</p>
      </div>

      <div className="collection-tabs" role="group" aria-label="Resource collections">
        {[['all', 'All resources'], ['saved', 'Bookmarks'], ['recent', 'Recently viewed']].map(([id, label]) => (
          <button key={id} type="button" aria-pressed={view === id} onClick={() => setFilters({ view: id })}>{label}</button>
        ))}
      </div>

      {/* Filter Toolbar */}
      <div className="card-level-2 rounded-xl p-4 flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search resources"
            placeholder="Search by title, creator (CampusX, Striver), or topic..."
            className="w-full pl-9 pr-4 py-2.5 text-sm font-sans bg-[var(--surface-secondary)] border border-[var(--border-color)] rounded-lg focus:outline-none focus:border-[var(--text-primary)] text-[var(--text-primary)]"
          />
        </div>

        {/* Dropdown Filters */}
        <div className="flex items-center gap-2 flex-wrap text-xs">
          <div className="flex items-center gap-1 text-[var(--text-muted)] font-mono mr-1">
            <Filter className="w-3.5 h-3.5" /> Filters:
          </div>

          {/* Domain Dropdown */}
          <select
            value={selectedDomain}
            onChange={(e) => setSelectedDomain(e.target.value)}
            aria-label="Filter by domain"
            className="w-full sm:w-auto max-w-full px-3 py-2 font-mono text-sm bg-[var(--surface-secondary)] border border-[var(--border-color)] rounded-lg text-[var(--text-primary)] focus:outline-none"
          >
            <option value="all">All Domains</option>
            {allDomains.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>

          {/* Format / Type Dropdown */}
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            aria-label="Filter by format"
            className="w-full sm:w-auto max-w-full px-3 py-2 font-mono text-sm bg-[var(--surface-secondary)] border border-[var(--border-color)] rounded-lg text-[var(--text-primary)] focus:outline-none"
          >
            <option value="all">All Formats</option>
            {availableTypes.map((t) => (
              <option key={t} value={t}>
                {TYPE_LABELS[t] ?? t}
              </option>
            ))}
          </select>

          {/* Level Dropdown */}
          <select
            value={selectedLevel}
            onChange={(e) => setSelectedLevel(e.target.value)}
            aria-label="Filter by level"
            className="w-full sm:w-auto max-w-full px-3 py-2 font-mono text-sm bg-[var(--surface-secondary)] border border-[var(--border-color)] rounded-lg text-[var(--text-primary)] focus:outline-none"
          >
            <option value="all">All Levels</option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>
      </div>

      {/* Results Count Bar */}
      <div className="flex items-center justify-between text-sm font-mono text-[var(--text-muted)]">
        <span aria-live="polite">Showing {filteredResources.length} of {collection.length} resources</span>
        {(selectedDomain !== 'all' || selectedType !== 'all' || selectedLevel !== 'all' || searchQuery !== '') && (
          <button
            onClick={() => view === 'all' ? resetFilters() : setFilters({ domain: 'all', type: 'all', level: 'all', q: '' })}
            className="text-[var(--accent-text)] hover:underline"
          >
            Reset All Filters
          </button>
        )}
      </div>

      {/* Resources Grid */}
      {filteredResources.length === 0 ? (
        <div className="card-level-2 rounded-xl p-12 text-center text-[var(--text-muted)]">
          <BookOpen className="w-8 h-8 text-[var(--text-muted)] mx-auto mb-2" />
          <p className="font-medium text-sm">{view === 'saved' && !collection.length ? 'Bookmark resources to find them here.' : view === 'recent' && !collection.length ? 'Open a resource to see it here.' : 'No resources match your search criteria.'}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResources.map((res) => (
            <ResourceCard key={res.id} resource={res} />
          ))}
        </div>
      )}
    </div>
  )
}
