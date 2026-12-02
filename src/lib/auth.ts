// Mock auth so the account screens work end to end in the browser.
// Replace each function with the Supabase call named in its comment.
import { sampleRunner, setSession } from './session'

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

export type AuthError = 'invalid' | 'not-admin' | 'exists' | 'network'
type Result = { ok: true } | { ok: false; error: AuthError }

const isAdminEmail = (email: string) => email.trim().toLowerCase().endsWith('@7amrunclub.in')

export async function signIn(email: string, password: string): Promise<Result> {
  // supabase.auth.signInWithPassword({ email, password })
  await wait(700)
  if (password.length < 8) return { ok: false, error: 'invalid' }
  setSession(sampleRunner(email, isAdminEmail(email) ? 'admin' : 'runner'))
  return { ok: true }
}

export async function signInAdmin(email: string, password: string): Promise<Result> {
  // signInWithPassword, then check profiles.role === 'admin' on the server
  await wait(700)
  if (password.length < 8) return { ok: false, error: 'invalid' }
  if (!isAdminEmail(email)) return { ok: false, error: 'not-admin' }
  setSession(sampleRunner(email, 'admin'))
  return { ok: true }
}

export async function signUp(input: { name: string; age: number; phone: string; email: string; password: string }): Promise<Result> {
  // POST /api/auth/signup -> auth.admin.createUser({ email, password, email_confirm: true }) + profiles row
  await wait(900)
  setSession({ email: input.email, role: 'runner', name: input.name, age: input.age, phone: input.phone })
  return { ok: true }
}

export async function sendResetLink(_email: string) {
  // supabase.auth.resetPasswordForEmail(email, { redirectTo: `${origin}/forgot-password?step=reset` })
  await wait(700)
  return { ok: true as const }
}

export async function updatePassword(_password: string) {
  // supabase.auth.updateUser({ password })
  await wait(700)
  return { ok: true as const }
}

export function signOut() {
  // supabase.auth.signOut()
  setSession(null)
}
