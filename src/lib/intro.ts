import { useSyncExternalStore } from 'react'

/**
 * The welcome screen ("Ignition") runs once per session and only when the
 * visitor lands on the home page; deep links (projects, privacy) skip it.
 */
const KEY = 'btc:intro-seen'
const listeners = new Set<() => void>()

function initial() {
  if (typeof window === 'undefined') return false
  try {
    const atHome = ['', '#', '#/'].includes(window.location.hash)
    return atHome && !window.sessionStorage.getItem(KEY)
  } catch {
    return false
  }
}

let active = initial()

export function finishIntro() {
  if (!active) return
  active = false
  try {
    window.sessionStorage.setItem(KEY, '1')
  } catch {
    /* storage unavailable: intro simply shows again next visit */
  }
  listeners.forEach((l) => l())
}

const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => listeners.delete(l)
}

export const useIntroActive = () =>
  useSyncExternalStore(
    subscribe,
    () => active,
    () => false,
  )
