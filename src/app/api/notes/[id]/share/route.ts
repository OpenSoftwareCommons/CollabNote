import { NextResponse } from 'next/server'
import { getCurrentUserId } from '@/lib/auth'
import { shareNote } from '@/lib/db'

export async function POST(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params
  const userId = await getCurrentUserId()
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const note = await shareNote(id, userId)
  if (!note) return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  return NextResponse.json({ note, url: `/notes/${id}?share=1` })
}