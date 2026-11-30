import { useEffect, useState } from 'react'

export const QUERY_NAVIGATION = 'guide-query-navigation'

function readQuery<T extends Record<string, string>>(defaults: T): T {
  const params = new URLSearchParams(window.location.search)
  const values = { ...defaults }
  for (const key of Object.keys(defaults)) {
    const value = params.get(key)
    if (value !== null) (values as Record<string, string>)[key] = value
  }
  return values
}

/** Keep shareable filters in the URL without adding history entries as the user types. */
export function useQueryState<T extends Record<string, string>>(defaults: T) {
  const [initialDefaults] = useState(defaults)
  const [state, setState] = useState(() => readQuery(initialDefaults))

  useEffect(() => {
    const sync = () => setState(readQuery(initialDefaults))
    window.addEventListener('popstate', sync)
    window.addEventListener(QUERY_NAVIGATION, sync)
    return () => {
      window.removeEventListener('popstate', sync)
      window.removeEventListener(QUERY_NAVIGATION, sync)
    }
  }, [initialDefaults])

  const update = (patch: Partial<T>) => {
    const url = new URL(window.location.href)
    for (const key of Object.keys(patch)) {
      const value = patch[key]
      if (value === initialDefaults[key] || !value) url.searchParams.delete(key)
      else url.searchParams.set(key, value)
    }
    window.history.replaceState(window.history.state, '', url)
    setState(readQuery(initialDefaults))
  }

  return [state, update, () => update(initialDefaults)] as const
}
