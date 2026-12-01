import { ArrowDown, ArrowRight, ArrowUpRight, ChevronDown, Cpu, Layers3, Terminal } from 'lucide-react'
import { allDomains, softwareDomains, hardwareDomains, specializedDomains } from '../data/domains'
import { allResources } from '../data/resources'
import { goalRoadmaps } from '../data/roadmaps'
import { firstYearFlowchartStages } from '../data/checklists'
import { realityPrinciples } from '../data/realityCheck'

import { ContinueJourney, InterestPicker } from '../components/home/JourneyHome'
import { TerrainMap } from '../components/home/TerrainMap'
import { Cloud, Sparkle, WaveDivider } from '../components/common/Decor'

const domainGroups = [
  { title: 'Software & computing', icon: Terminal, domains: softwareDomains, filter: 'software', tone: 'tone-sky' },
  { title: 'Hardware & engineering', icon: Cpu, domains: hardwareDomains, filter: 'hardware', tone: 'tone-mint' },
  { title: 'Specialized & emerging', icon: Layers3, domains: specializedDomains, filter: 'specialized', tone: 'tone-coral' },
]

const glance = [
  { value: allDomains.length, label: 'domains' },
  { value: allResources.length, label: 'resources' },
  { value: goalRoadmaps.length, label: 'roadmaps' },
  { value: firstYearFlowchartStages.length, label: 'checklist stages' },
]

export function HomePage() {
  return (
    <div className="home">
      <section className="home-hero">
        <div className="hero-sky" aria-hidden="true">
          <Cloud className="hero-cloud hero-cloud-a" />
          <Cloud className="hero-cloud hero-cloud-b" />
          <Cloud className="hero-cloud hero-cloud-c" />
          <Sparkle className="hero-spark hero-spark-a" />
          <Sparkle className="hero-spark hero-spark-b" />
          <Sparkle className="hero-spark hero-spark-c" />
        </div>
        <div className="editorial-shell hero-layout">
          <div className="hero-copy">
            <p className="eyebrow hero-pill"><span className="status-dot" /> NIT Hamirpur · First-year field guide</p>
            <h1>Your college journey <em>starts here.</em></h1>
            <p className="hero-description">Everything you need to navigate your first year at NIT Hamirpur — built by students, for students.</p>
            <div className="hero-actions">
              <a href="/checklists" className="editorial-button primary-button">Start your first year <ArrowRight size={17} /></a>
              <a href="#start" className="editorial-button secondary-button">Find your learning path <ArrowDown size={16} /></a>
            </div>
            <ul className="hero-stats" aria-label="The guide at a glance">
              {glance.map(({ value, label }) => (
                <li key={label}><strong>{value}</strong> {label}</li>
              ))}
            </ul>
          </div>
          <div className="hero-visual">
            <Sparkle className="hero-sticker hero-sticker-spark" />
            <TerrainMap />
          </div>
        </div>
        <WaveDivider />
      </section>

      <nav className="home-index editorial-shell cycle" aria-label="On this page">
        <span className="eyebrow">In this guide</span>
        <a href="#start">Start here <ArrowDown size={13} /></a>
        <a href="#domains">Learning domains <ArrowDown size={13} /></a>
        <a href="#campus">Life at NITH <ArrowDown size={13} /></a>
        <a href="#questions">Common questions <ArrowDown size={13} /></a>
      </nav>

      <ContinueJourney />
      <InterestPicker />

      <section id="domains" className="home-section domains-band" data-reveal>
        <div className="editorial-shell">
          <div className="section-heading">
            <h2>Find what you like building.</h2>
            <a href="/explore" className="text-link">Explore all domains <ArrowUpRight size={16} /></a>
          </div>
          <div className="home-domain-grid">
            {domainGroups.map(({ title, icon: Icon, domains, filter, tone }) => (
              <div className={`home-domain-group ${tone}`} key={title}>
                <span className="domain-count" aria-hidden="true">{domains.length}</span>
                <Icon size={22} strokeWidth={1.7} />
                <h3>{title}</h3>
                <ul>
                  {domains.slice(0, 3).map(domain => (
                    <li key={domain.id}><a href={`/domain/${domain.id}`}>{domain.name}<ArrowUpRight size={14} /></a></li>
                  ))}
                </ul>
                <a href={`/explore?category=${filter}`} className="text-link">View all {domains.length} <ArrowRight size={15} /></a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="campus" className="editorial-shell home-section campus-section" data-reveal>
        <div>
          <p className="eyebrow">Life at NITH</p>
          <h2>Find your people.</h2>
          <p>Get to know the departmental teams, student societies and festivals that shape campus life at NIT Hamirpur. Start with OJAS, VIBHAV, TEAM .EXE or App Team NITH.</p>
          <a href="/nith-ecosystem" className="text-link">Explore the NITH ecosystem <ArrowUpRight size={16} /></a>
        </div>
        <blockquote>
          <p>“{realityPrinciples[0].seniorQuote}”</p>
          <a href="/reality-check" className="text-link">Read the senior reality check <ArrowUpRight size={16} /></a>
        </blockquote>
      </section>

      <section id="questions" className="editorial-shell home-section faq-section" data-reveal>
        <h2>Common questions</h2>
        <div>
          <details><summary>Where should I start in my first year?<ChevronDown size={17} /></summary><p>Begin with <a href="/checklists">the first-year checklist</a>. Set up your tools, learn the fundamentals and build a small project before committing to a specialization.</p></details>
          <details><summary>How do I choose a learning domain?<ChevronDown size={17} /></summary><p>Compare prerequisites and starter projects in <a href="/explore">the domain catalogue</a>. If you have a goal in mind, choose from {goalRoadmaps.length} <a href="/roadmaps">learning roadmaps</a>.</p></details>
          <details><summary>How can I find material at my level?<ChevronDown size={17} /></summary><p>Use the level filter in the <a href="/resources">resource library</a> to narrow its {allResources.length} entries to beginner, intermediate or advanced material. Bookmark links you want to revisit.</p></details>
        </div>
      </section>
    </div>
  )
}
