import { NextResponse } from 'next/server'
import { requireFeature } from '@/lib/plan-guard'

export async function GET() {
  const guard = await requireFeature('audit_logs')
  if (guard instanceof Response) return guard
  // Placeholder: in production, return audit log entries
  return NextResponse.json({ entries: [], message: 'Audit logs (business plan)' })
}