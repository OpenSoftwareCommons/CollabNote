import { NextResponse } from 'next/server'
import { requireFeature } from '@/lib/plan-guard'

export async function GET() {
  const guard = await requireFeature('sso')
  if (guard instanceof Response) return guard
  return NextResponse.json({ sso: true, message: 'SSO configuration (business plan)' })
}