const CHECKLIST_STORAGE_KEY = 'nith_guide_checklists_v1'

export function getSavedChecklistItems(): Record<string, boolean> {
  try {
    const saved = JSON.parse(localStorage.getItem(CHECKLIST_STORAGE_KEY) ?? '{}')
    return saved && typeof saved === 'object' && !Array.isArray(saved) ? saved : {}
  } catch {
    return {}
  }
}

export function saveChecklistItem(itemId: string, isChecked: boolean, current: Record<string, boolean>) {
  const updated = { ...current, ...getSavedChecklistItems(), [itemId]: isChecked }
  try { localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(updated)) } catch { /* Keep progress for this session. */ }
  return updated
}
