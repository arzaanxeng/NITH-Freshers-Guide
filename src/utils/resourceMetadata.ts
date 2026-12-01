import type { Resource, ResourceType } from '../data/types'

export const resourceTypes: Record<ResourceType, string> = {
  youtube: 'YouTube video',
  playlist: 'YouTube playlist',
  documentation: 'Documentation',
  practice: 'Practice platform',
  course: 'Course',
  github: 'GitHub repository',
  blog: 'Article',
  project: 'Project',
}

// The catalogue labels language in a few existing entries. Untagged entries stay unknown.
export function resourceLanguage(resource: Resource) {
  for (const language of ['Hindi', 'English']) {
    if (resource.tags?.includes(language)
      || new RegExp(`\\b${language} (?:full-stack )?(?:course|tutorial|playlist|video)\\b`, 'i').test(resource.description)) return language
  }
}
