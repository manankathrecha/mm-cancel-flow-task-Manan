import crypto from 'crypto'
import { cookies } from 'next/headers'

const CSRF_COOKIE = 'csrfToken'
const MAX_AGE = 60 * 60 * 2 // 2h

export function generateCsrfToken(): string {
  return crypto.randomBytes(32).toString('hex')
}

export async function setCsrfCookie(token: string) {
  const store = await cookies()
  store.set({
    name: CSRF_COOKIE,
    value: token,
    httpOnly: true,
    sameSite: 'lax',
    secure: true,
    path: '/',
    maxAge: MAX_AGE,
  })
}

export async function getCsrfCookie(): Promise<string | undefined> {
  const store = await cookies()
  return store.get(CSRF_COOKIE)?.value
}

export async function verifyCsrf(headerToken: string | null): Promise<boolean> {
  const cookieToken = await getCsrfCookie()
  if (!cookieToken || !headerToken) return false
  if (cookieToken.length !== headerToken.length) return false
  return crypto.timingSafeEqual(Buffer.from(cookieToken), Buffer.from(headerToken))
}
