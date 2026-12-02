// Mock auth so the account screens work end to end in the browser.
// Replace each function with the Supabase call named in its comment.

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

export type AuthError = 'invalid' | 'not-admin' | 'exists' | 'network'

export async function signIn(_email: string, password: string): Promise<{ ok: true } | { ok: false; error: AuthError }> {
  // supabase.auth.signInWithPassword({ email, password })
  await wait(700)
  if (password.length < 8) return { ok: false, error: 'invalid' }
  return { ok: true }
}

export async function signInAdmin(email: string, password: string) {
  // signInWithPassword, then check profiles.role === 'admin' on the server
  const res = await signIn(email, password)
  if (!res.ok) return res
  if (!email.trim().toLowerCase().endsWith('@7amrunclub.in')) return { ok: false as const, error: 'not-admin' as const }
  return res
}

export async function signUp(_input: { name: string; age: number; phone: string; email: string; password: string }) {
  // POST /api/auth/signup -> auth.admin.createUser({ email, password, email_confirm: true }) + profiles row
  await wait(900)
  return { ok: true as const }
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
