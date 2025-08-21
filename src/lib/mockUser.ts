import { cookies } from 'next/headers'

const COOKIE = 'mock_user_id'
const DEFAULT_USER_ID = '550e8400-e29b-41d4-a716-446655440001'
const ONE_YEAR = 60 * 60 * 24 * 365

export async function ensureMockUserId(): Promise<string> {
  const store = await cookies()
  const existing = store.get(COOKIE)?.value
  if (existing) return existing
  store.set({
    name: COOKIE,
    value: DEFAULT_USER_ID,
    httpOnly: true,
    sameSite: 'lax',
    secure: true,
    path: '/',
    maxAge: ONE_YEAR,
  })
  return DEFAULT_USER_ID
}

export async function getMockUserId(): Promise<string | undefined> {
  const store = await cookies()
  return store.get(COOKIE)?.value
}
