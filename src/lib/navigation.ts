import { useSyncExternalStore } from 'react'

export function go(path: string) {
  window.location.hash = path
}

function subscribe(callback: () => void) {
  window.addEventListener('hashchange', callback)
  return () => window.removeEventListener('hashchange', callback)
}

export function usePath() {
  return useSyncExternalStore(subscribe, () => window.location.hash.slice(1).replace(/\/$/, '') || '/')
}
