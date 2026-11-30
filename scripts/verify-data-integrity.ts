// Structural checks that don't need the network — catches broken
// references introduced when adding/editing domains, resources,
// roadmaps, or NITH clubs. Run this before verify-links (which does
// need the network and is slow) so obvious content bugs fail fast.

import { allDomains } from '../src/data/domains'
import { allResources } from '../src/data/resources'
import { goalRoadmaps } from '../src/data/roadmaps'
import { nithClubs } from '../src/data/nith'
import { SITE_URL } from '../src/data/config'
import { readFileSync } from 'node:fs'

const errors: string[] = []
const warnings: string[] = []

const domainIds = new Set(allDomains.map((d) => d.id))

// 1. Duplicate IDs (breaks routing / React keys / search de-dup)
function checkDuplicates(items: { id: string }[], label: string) {
  const seen = new Set<string>()
  for (const item of items) {
    if (seen.has(item.id)) errors.push(`Duplicate ${label} id: "${item.id}"`)
    seen.add(item.id)
  }
}
checkDuplicates(allDomains, 'domain')
checkDuplicates(allResources, 'resource')
checkDuplicates(goalRoadmaps, 'roadmap')
checkDuplicates(nithClubs, 'NITH club')

// 2. Every resource must point at a domain that actually exists
for (const res of allResources) {
  if (!domainIds.has(res.domain)) {
    errors.push(`Resource "${res.id}" references unknown domain "${res.domain}"`)
  }
  if (!res.url || !res.url.startsWith('http')) {
    errors.push(`Resource "${res.id}" has a missing/invalid url: "${res.url}"`)
  }
}

// 3. Roadmaps must point at existing domains and catalogue resources.
const resourceIds = new Set(allResources.map(resource => resource.id))
for (const roadmap of goalRoadmaps) {
  if (!domainIds.has(roadmap.domainId)) {
    errors.push(`Roadmap "${roadmap.id}" references unknown domain "${roadmap.domainId}"`)
  }
  if (roadmap.phases.length === 0) {
    warnings.push(`Roadmap "${roadmap.id}" has no phases`)
  }
  for (const phase of roadmap.phases) {
    for (const resourceId of phase.resourceIds ?? []) {
      if (!resourceIds.has(resourceId)) {
        errors.push(`Roadmap "${roadmap.id}" phase ${phase.phase} references unknown resource "${resourceId}"`)
      }
    }
  }
}

// 4. Every domain should have at least one resource, or it's a dead end
// for anyone who lands on that page
for (const domain of allDomains) {
  const hasResources = allResources.some((r) => r.domain === domain.id)
  if (!hasResources) warnings.push(`Domain "${domain.id}" has zero resources`)
  if (domain.roadmapSteps.length === 0) warnings.push(`Domain "${domain.id}" has no roadmap steps`)
  if (domain.projectIdeas.length === 0) warnings.push(`Domain "${domain.id}" has no project ideas`)
}

// 5. Resources marked verified should have a lastVerified date, and vice versa
for (const res of allResources) {
  if (res.verified && !res.lastVerified) {
    warnings.push(`Resource "${res.id}" is marked verified but has no lastVerified date`)
  }
}

// 6. Every URL field must be a well-formed http(s) URL. verify-links only
// checks `url`, so a typo in officialDocUrl / fallbackUrl / docUrl would
// otherwise ship as a dead button.
const isHttpUrl = (value: string | undefined): boolean => {
  if (!value) return false
  try {
    const { protocol } = new URL(value)
    return protocol === 'https:' || protocol === 'http:'
  } catch {
    return false
  }
}
for (const res of allResources) {
  if (!isHttpUrl(res.url)) errors.push(`Resource "${res.id}" url is not a valid http(s) URL: "${res.url}"`)
  for (const field of ['fallbackUrl', 'officialDocUrl'] as const) {
    const value = res[field]
    if (value !== undefined && !isHttpUrl(value)) {
      errors.push(`Resource "${res.id}" ${field} is not a valid http(s) URL: "${value}"`)
    }
  }
}
for (const domain of allDomains) {
  for (const tech of domain.coreTechnologies) {
    if (!isHttpUrl(tech.docUrl)) {
      errors.push(`Domain "${domain.id}" technology "${tech.name}" has an invalid docUrl: "${tech.docUrl}"`)
    }
  }
}

// 7. The same URL listed under two resources shows up twice on the
// Resources page. Sometimes intentional (cross-listed across domains), so
// this only warns.
const idByUrl = new Map<string, string>()
for (const res of allResources) {
  const key = res.url.trim().replace(/\/+$/, '').toLowerCase()
  const first = idByUrl.get(key)
  if (first) warnings.push(`Resources "${first}" and "${res.id}" share the same url: ${res.url}`)
  else idByUrl.set(key, res.id)
}

// 8. public/sitemap.xml and robots.txt are hand-maintained. Catch a new
// domain page missing from the sitemap, a sitemap entry for a page that no
// longer exists, or a host that drifted from SITE_URL.
const siteHost = SITE_URL.replace(/\/+$/, '')
const sitemap = readFileSync(new URL('../public/sitemap.xml', import.meta.url), 'utf8')
const robots = readFileSync(new URL('../public/robots.txt', import.meta.url), 'utf8')
const sitemapLocs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
for (const loc of sitemapLocs) {
  if (!loc.startsWith(`${siteHost}/`) && loc !== siteHost) {
    errors.push(`sitemap.xml entry is not on SITE_URL (${siteHost}): ${loc}`)
  }
}
const sitemapDomainIds = new Set(
  sitemapLocs.filter((l) => l.includes('/domain/')).map((l) => decodeURIComponent(l.split('/domain/')[1])),
)
for (const domain of allDomains) {
  if (!sitemapDomainIds.has(domain.id)) errors.push(`Domain "${domain.id}" is missing from public/sitemap.xml`)
}
for (const id of sitemapDomainIds) {
  if (!domainIds.has(id)) errors.push(`public/sitemap.xml lists /domain/${id}, which is not a real domain`)
}
if (!robots.includes(`Sitemap: ${siteHost}/sitemap.xml`)) {
  errors.push(`public/robots.txt Sitemap line does not match SITE_URL (${siteHost})`)
}

console.log('\nNITH FRESHER\'S GUIDE')
console.log('DATA INTEGRITY CHECK')
console.log('──────────────────────────────────────────────────')
console.log(`Domains: ${allDomains.length} | Resources: ${allResources.length} | Roadmaps: ${goalRoadmaps.length} | NITH entries: ${nithClubs.length}`)
console.log('──────────────────────────────────────────────────\n')

if (warnings.length > 0) {
  console.log(`⚠ ${warnings.length} warning(s):`)
  warnings.forEach((w) => console.log(`  - ${w}`))
  console.log('')
}

if (errors.length > 0) {
  console.error(`✗ ${errors.length} error(s):`)
  errors.forEach((e) => console.error(`  - ${e}`))
  console.error('\n🚨 Data integrity check failed.\n')
  process.exit(1)
} else {
  console.log('🎉 All structural checks passed.\n')
  process.exit(0)
}
