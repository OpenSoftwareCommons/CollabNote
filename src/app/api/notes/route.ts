import { NextResponse } from 'next/server'
import { getCurrentUserId } from '@/lib/auth'
import { listNotesForUser, createNote, listWorkspacesForUser } from '@/lib/db'

export async function GET() {
  const userId = await getCurrentUserId()
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const notes = await listNotesForUser(userId)
  return NextResponse.json({ notes })
}

export async function POST(req: Request) {
  const userId = await getCurrentUserId()
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const body = await req.json().catch(() => ({}))
  const workspaces = await listWorkspacesForUser(userId)
  const wsId = workspaces[0]?.id
  if (!wsId) return NextResponse.json({ error: 'No workspace' }, { status: 400 })
  const result = await createNote(userId, wsId, String(body.title || 'Untitled'))
  if (!result || (result as any).ok === false) {
    return NextResponse.json({ error: 'Starter plan limit reached (5 notes). Upgrade to create more.' }, { status: 403 })
  }
  const note = (result as any).note
  return NextResponse.json({ note })
}