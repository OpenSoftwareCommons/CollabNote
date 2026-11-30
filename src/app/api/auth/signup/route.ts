import { NextResponse } from 'next/server'
import { findUserByEmail, createUser } from '@/lib/db'
import { hashPassword, setSessionCookie } from '@/lib/auth'

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}))
  const name = String(body.name || '').trim()
  const email = String(body.email || '').trim()
  const password = String(body.password || '')
  if (!name || !email || password.length < 6) {
    return NextResponse.json({ error: 'Invalid input' }, { status: 400 })
  }
  if (await findUserByEmail(email)) {
    return NextResponse.json({ error: 'Email already in use' }, { status: 409 })
  }
  const hash = hashPassword(password)
  const user = await createUser(name, email, hash)
  await setSessionCookie(user.id)
  return NextResponse.json({ user: { id: user.id, name: user.name, email: user.email } })
}