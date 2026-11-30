import React from 'react'
import { Compass, Home } from 'lucide-react'

export const NotFoundPage: React.FC = () => (
  <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-5">
    <span className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent-text)]">404</span>
    <h1 className="font-display font-bold text-3xl sm:text-4xl text-[var(--text-primary)]">We couldn't find that page</h1>
    <p className="text-base text-[var(--text-body)] leading-relaxed">
      The link may be old or mistyped. Try the domain catalog, or press <kbd className="px-1.5 py-0.5 text-xs font-mono bg-[var(--surface-secondary)] border border-[var(--border-color)] rounded">/</kbd> to search the whole guide.
    </p>
    <div className="flex flex-wrap justify-center gap-3 pt-2">
      <a href="/explore" className="px-4 py-2.5 bg-[var(--text-primary)] hover:bg-[var(--accent-fill)] hover:text-[var(--on-accent)] text-[var(--surface-primary)] font-semibold text-sm rounded-lg transition-colors inline-flex items-center gap-2">
        <Compass className="w-4 h-4" /> Explore domains
      </a>
      <a href="/" className="px-4 py-2.5 bg-[var(--surface-secondary)] hover:bg-[var(--border-color)] border border-[var(--border-color)] text-[var(--text-primary)] font-semibold text-sm rounded-lg transition-colors inline-flex items-center gap-2">
        <Home className="w-4 h-4" /> Home
      </a>
    </div>
  </div>
)
