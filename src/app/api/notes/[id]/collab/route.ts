import { NextResponse } from 'next/server'
import { getCurrentUserId } from '@/lib/auth'
import { getNote, touchPresence, getPresence, findUserById } from '@/lib/db'

export async function GET(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params
  const note = await getNote(id)
  if (!note) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  const userId = await getCurrentUserId()
  if (!note.publicShare && note.ownerId !== userId && !note.collaborators.includes(userId ?? '')) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }
  const presence = await getPresence(id)
  return NextResponse.json({ note, presence })
}

export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params
  const userId = await getCurrentUserId()
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const user = await findUserById(userId)
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const presence = await touchPresence(id, userId, user.name)
  return NextResponse.json({ presence })
}