import React from 'react'
import { Search, Filter } from 'lucide-react'
import { allDomains } from '../data/domains'
import { DomainCard } from '../components/cards/DomainCard'
import { useQueryState } from '../utils/useQueryState'

export const ExplorePage: React.FC = () => {
  const [filters, setFilters, resetFilters] = useQueryState({ category: 'all', difficulty: 'all', q: '' })
  const selectedCategory = filters.category
  const selectedDifficulty = filters.difficulty
  const searchQuery = filters.q
  const setSelectedCategory = (v: string) => setFilters({ category: v })
  const setSelectedDifficulty = (v: string) => setFilters({ difficulty: v })
  const setSearchQuery = (v: string) => setFilters({ q: v })

  const filteredDomains = allDomains.filter((domain) => {
    const matchesCategory = selectedCategory === 'all' || domain.category === selectedCategory
    const matchesDifficulty = selectedDifficulty === 'all' || domain.difficulty.toLowerCase() === selectedDifficulty.toLowerCase()
    const matchesSearch =
      searchQuery === '' ||
      domain.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      domain.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
      domain.coreTechnologies.some((t) => t.name.toLowerCase().includes(searchQuery.toLowerCase()))

    return matchesCategory && matchesDifficulty && matchesSearch
  })

  return (
    <div className="editorial-shell py-8 space-y-8">
      <div className="catalog-heading" data-tone="sky">
        <p className="eyebrow">Domain catalogue</p>
        <h1>Explore technical domains</h1>
        <p className="text-[0.9375rem] text-[var(--text-body)] mt-2 max-w-2xl">
          Comprehensive field guides covering Software, Hardware, and Specialized engineering fields. Every domain includes realistic timelines, prerequisites, curated resources, and project ideas.
        </p>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="card-level-2 rounded-xl p-4 flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[var(--accent-text)] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search domains"
            placeholder="Search domain or tech (e.g. Python, ESP32, React, Verilog)..."
            className="w-full pl-10 pr-4 py-2.5 text-sm font-sans bg-[var(--surface-secondary)] border border-[var(--border-color)] rounded-full focus:outline-none focus:border-[var(--accent-fill)] text-[var(--text-primary)]"
          />
        </div>

        {/* Category & Difficulty Filters */}
        <div className="flex items-center gap-2 flex-wrap text-xs">
          <div className="flex items-center gap-1 text-[var(--text-muted)] font-mono mr-1">
            <Filter className="w-3.5 h-3.5" /> Filter:
          </div>

          {/* Category Pills */}
          {['all', 'software', 'hardware', 'specialized'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              aria-pressed={selectedCategory === cat}
              className={`px-4 py-1.5 rounded-full font-mono uppercase font-bold text-xs transition-all ${
                selectedCategory === cat
                  ? 'bg-[var(--accent-fill)] text-[var(--on-accent)] shadow-sm'
                  : 'bg-[var(--surface-secondary)] text-[var(--text-body)] hover:bg-[var(--accent-subtle)] hover:text-[var(--accent-text)]'
              }`}
            >
              {cat}
            </button>
          ))}

          <span className="text-[var(--border-color)]" aria-hidden="true">|</span>

          {/* Difficulty Filter */}
          <select
            value={selectedDifficulty}
            onChange={(e) => setSelectedDifficulty(e.target.value)}
            aria-label="Filter by difficulty"
            className="w-full sm:w-auto max-w-full px-4 py-2 font-mono text-sm bg-[var(--surface-secondary)] border border-[var(--border-color)] rounded-full text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-fill)]"
          >
            <option value="all">All Difficulties</option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>
      </div>

      <p className="text-sm font-mono text-[var(--text-muted)]" aria-live="polite">
        Showing {filteredDomains.length} of {allDomains.length} domains
      </p>

      {/* Domain Cards Grid */}
      {filteredDomains.length === 0 ? (
        <div className="card-level-2 rounded-xl p-12 text-center text-[var(--text-muted)]">
          <p className="font-medium text-sm">No domains match your filters.</p>
          <button
            onClick={resetFilters}
            className="mt-3 px-3 py-1.5 text-xs font-mono text-[var(--accent-text)] border border-[var(--accent-border)] rounded-lg hover:bg-[var(--accent-subtle)]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDomains.map((domain) => (
            <DomainCard key={domain.id} domain={domain} />
          ))}
        </div>
      )}
    </div>
  )
}
