import { useSyncExternalStore } from 'react'

// Mock session kept in localStorage until Supabase Auth replaces it.
export interface Session {
  email: string
  role: 'runner' | 'admin'
  name: string
  age: number
  phone: string
}

const KEY = '7am-session'
const listeners = new Set<() => void>()

function read(): Session | null {
  try {
    const raw = window.localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as Session) : null
  } catch {
    return null
  }
}

let current = read()

function emit() {
  current = read()
  listeners.forEach((l) => l())
}

export function setSession(s: Session | null) {
  try {
    if (s) window.localStorage.setItem(KEY, JSON.stringify(s))
    else window.localStorage.removeItem(KEY)
  } catch {
    // Storage blocked (private mode): the session just won't persist.
  }
  emit()
}

export function useSession() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb)
      return () => listeners.delete(cb)
    },
    () => current,
    () => null,
  )
}

export const sampleRunner = (email: string, role: Session['role'] = 'runner'): Session => ({
  email,
  role,
  name: role === 'admin' ? 'Club Admin' : 'Asha Shetty',
  age: 29,
  phone: '9876543210',
})
