import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Compass, Menu, Moon, Search, Sun, X } from 'lucide-react'
import { SITE_CONFIG } from '../../data/config'

const links = [
  { label: 'Explore', path: '/explore' },
  { label: 'Roadmaps', path: '/roadmaps' },
  { label: 'Resources', path: '/resources' },
  { label: 'Checklist', path: '/checklists' },
  { label: 'Campus', path: '/nith-ecosystem' },
  { label: 'Reality check', path: '/reality-check' },
]

const TEXT_SIZE_KEY = 'nith_guide_text_size_v1'
const textSizes = ['base', 'lg', 'xl'] as const
type TextSize = typeof textSizes[number]

function readTextSize(): TextSize {
  try {
    const value = localStorage.getItem(TEXT_SIZE_KEY)
    if (value === 'lg' || value === 'xl') return value
  } catch { /* Storage may be unavailable. */ }
  return 'base'
}

const THEME_KEY = 'nith_guide_theme_v1'
const isMac = /Mac|iPhone|iPad/i.test(navigator.platform || navigator.userAgent)

interface NavbarProps {
  currentPath: string
  onOpenSearch: () => void
}

export function Navbar({ currentPath, onOpenSearch }: NavbarProps) {
  const [menuPath, setMenuPath] = useState<string | null>(null)
  const [textSize, setTextSize] = useState<TextSize>(readTextSize)
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark')
  const menuButton = useRef<HTMLButtonElement>(null)
  const menuOpen = menuPath === currentPath

  useEffect(() => {
    document.documentElement.dataset.textSize = textSize
    try { localStorage.setItem(TEXT_SIZE_KEY, textSize) } catch { /* Storage may be unavailable. */ }
  }, [textSize])

  useEffect(() => {
    if (!menuOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !document.querySelector('[aria-modal="true"]')) {
        setMenuPath(null)
        menuButton.current?.focus()
      }
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  const toggleTheme = () => {
    const theme = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = theme
    setDark(!dark)
    try { localStorage.setItem(THEME_KEY, theme) } catch { /* Storage may be unavailable. */ }
  }

  const renderLinks = () => links.map(({ label, path }) => (
    <a href={path} key={path} onClick={() => setMenuPath(null)}
      aria-current={currentPath === path || (currentPath === '/domain' && path === '/explore') ? 'page' : undefined}>
      {label}
    </a>
  ))

  return (
    <header className="site-header no-print">
      <div className="editorial-shell header-inner">
        <a className="site-brand" href="/" aria-label="NITH Fresher's Guide home" onClick={() => setMenuPath(null)}>
          <span className="brand-mark"><Compass size={20} strokeWidth={1.6} /></span>
          <span>NITH <span className="brand-label">Fresher’s Guide</span><span className="brand-short">Guide</span></span>
        </a>
        <nav className="desktop-links" aria-label="Main">{renderLinks()}</nav>
        <div className="header-controls">
          <button className="header-search" onClick={() => { setMenuPath(null); onOpenSearch() }}
            aria-label={`Search guide (${isMac ? 'Command' : 'Control'} + K)`}>
            <Search size={17} /><span>Search</span><kbd>{isMac ? '⌘K' : 'Ctrl K'}</kbd>
          </button>
          <button className="icon-button" onClick={toggleTheme} aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`} title={dark ? 'Light mode' : 'Dark mode'}>
            {dark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button className="icon-button text-size-control" onClick={() => setTextSize(textSizes[(textSizes.indexOf(textSize) + 1) % textSizes.length])}
            aria-label={`Text size: ${{ base: 'Normal', lg: 'Large', xl: 'Extra large' }[textSize]}. Activate to change.`} title="Change text size">
            Aa
          </button>
          <button className="icon-button menu-toggle" ref={menuButton} onClick={() => setMenuPath(menuOpen ? null : currentPath)}
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="mobile-menu">
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
      <nav className="mobile-links editorial-shell" id="mobile-menu" aria-label="Mobile" hidden={!menuOpen}>
        {renderLinks()}
        <a href={SITE_CONFIG.githubUrl} target="_blank" rel="noopener noreferrer">Star on GitHub <ArrowUpRight size={15} /></a>
      </nav>
    </header>
  )
}
