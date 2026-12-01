import React from 'react'
import { Compass, Star } from 'lucide-react'
import { SITE_CONFIG } from '../../data/config'
import { WaveDivider } from './Decor'

export const Footer: React.FC = () => {
  return (
    <footer className="site-footer">
      <WaveDivider className="footer-wave" />
      <div className="editorial-shell">
        <div className="footer-grid">
          <div>
            <a href="/" className="footer-brand" aria-label={`${SITE_CONFIG.title} home`}>
              <span className="brand-mark"><Compass size={22} strokeWidth={1.7} /></span>
              {SITE_CONFIG.title}
            </a>
            <p className="footer-blurb">
              {SITE_CONFIG.subtitle} — A practical, honest, student-first technical map for National Institute of Technology Hamirpur students.
            </p>
            <p className="footer-credit">
              Created by <span>{SITE_CONFIG.authorName}</span>
            </p>
            <a href={SITE_CONFIG.githubUrl} target="_blank" rel="noopener noreferrer" className="footer-github">
              <Star size={16} /> Star on GitHub
            </a>
          </div>

          <div>
            <h4 className="footer-heading">Quick Entry</h4>
            <ul className="footer-links">
              <li><a href="/explore">Explore Domains</a></li>
              <li><a href="/roadmaps">Goal Roadmaps</a></li>
              <li><a href="/resources">Resource Directory</a></li>
              <li><a href="/checklists">First-Year Flowchart</a></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">NITH &amp; Reality</h4>
            <ul className="footer-links">
              <li><a href="/reality-check">Senior Reality Check</a></li>
              <li><a href="/nith-ecosystem">Departmental Teams &amp; Clubs</a></li>
              <li><a href="/domain/ai-ml">Start AI / ML</a></li>
              <li><a href="/domain/electronics-embedded">Start Electronics &amp; Embedded</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.title} • {SITE_CONFIG.subtitle}</p>
          <p>Created by {SITE_CONFIG.authorName} • {SITE_CONFIG.edition}</p>
        </div>
      </div>
    </footer>
  )
}
