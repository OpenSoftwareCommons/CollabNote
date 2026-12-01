import { getCurrentUserId } from './auth'
import { findUserById } from './db'
import { hasFeature, type Feature } from './plans'

export async function requireFeature(feature: Feature): Promise<{ userId: string } | Response> {
  const userId = await getCurrentUserId()
  if (!userId) return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 })
  const user = await findUserById(userId)
  if (!user || !hasFeature(user.plan, feature)) {
    return new Response(JSON.stringify({ error: 'Feature not available on your plan' }), { status: 403 })
  }
  return { userId }
}