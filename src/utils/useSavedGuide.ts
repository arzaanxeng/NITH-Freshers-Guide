import { useSyncExternalStore } from 'react'

interface SavedGuide {
  bookmarks: string[]
  recent: string[]
  completed: string[]
  interests: string[]
}

const KEY = 'nith_guide_activity_v1'
const empty: SavedGuide = { bookmarks: [], recent: [], completed: [], interests: [] }
const listeners = new Set<() => void>()

function readSavedGuide(): SavedGuide {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return empty
    const saved = JSON.parse(raw) as Partial<SavedGuide> | null
    const strings = (value: unknown) => Array.isArray(value) ? value.filter((id): id is string => typeof id === 'string') : []
    return { bookmarks: strings(saved?.bookmarks), recent: strings(saved?.recent), completed: strings(saved?.completed), interests: strings(saved?.interests) }
  } catch {
    return empty
  }
}

let current = readSavedGuide()

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

function publish() {
  listeners.forEach(listener => listener())
}

function setSavedGuide(next: SavedGuide) {
  current = next
  try { localStorage.setItem(KEY, JSON.stringify(next)) } catch { /* Keep changes for this session. */ }
  publish()
}

window.addEventListener('storage', event => {
  if (event.key !== KEY && event.key !== null) return
  current = readSavedGuide()
  publish()
})

function toggle(ids: string[], id: string) {
  return ids.includes(id) ? ids.filter(value => value !== id) : [...ids, id]
}

export function useSavedGuide() {
  return useSyncExternalStore(subscribe, () => current)
}

export function toggleBookmark(id: string) {
  setSavedGuide({ ...current, bookmarks: toggle(current.bookmarks, id) })
}

export function recordResourceVisit(id: string) {
  setSavedGuide({ ...current, recent: [id, ...current.recent.filter(value => value !== id)].slice(0, 20) })
}

export function toggleStage(id: string) {
  setSavedGuide({ ...current, completed: toggle(current.completed, id) })
}

export function toggleInterest(id: string) {
  setSavedGuide({ ...current, interests: toggle(current.interests, id) })
}
