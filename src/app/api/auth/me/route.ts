import { NextResponse } from 'next/server'
import { getCurrentUserId } from '@/lib/auth'
import { findUserById } from '@/lib/db'

export async function GET() {
  const userId = await getCurrentUserId()
  if (!userId) return NextResponse.json({ user: null })
  const u = await findUserById(userId)
  if (!u) return NextResponse.json({ user: null })
  return NextResponse.json({ user: { id: u.id, name: u.name, email: u.email } })
}