import { NextResponse } from 'next/server'
import { getCurrentUserId } from '@/lib/auth'
import { getNote, updateNote, deleteNote, shareNote } from '@/lib/db'

export async function GET(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params
  const note = await getNote(id)
  if (!note) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  const userId = await getCurrentUserId()
  if (!note.publicShare && note.ownerId !== userId && !note.collaborators.includes(userId ?? '')) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }
  return NextResponse.json({ note })
}

export async function PATCH(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params
  const userId = await getCurrentUserId()
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const note = await getNote(id)
  if (!note) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  if (note.ownerId !== userId && !note.collaborators.includes(userId)) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }
  const body = await req.json().catch(() => ({}))
  const result = await updateNote(id, { title: body.title, content: body.content }, body.version)
  if (!result.ok) {
    return NextResponse.json({ error: result.reason, note: (result as any).note }, { status: 409 })
  }
  return NextResponse.json({ note: result.note })
}

export async function DELETE(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params
  const userId = await getCurrentUserId()
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const ok = await deleteNote(id, userId)
  if (!ok) return NextResponse.json({ error: 'Forbidden or not found' }, { status: 403 })
  return NextResponse.json({ ok: true })
}