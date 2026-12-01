import type { Plan } from './types'

export type Feature =
  | 'unlimited_notes'
  | 'workspaces'
  | 'realtime_collab'
  | 'priority_support'
  | 'sso'
  | 'audit_logs'
  | 'admin_controls'
  | 'dedicated_support'
  | 'student_discount'

const PLAN_FEATURES: Record<Plan, Set<Feature>> = {
  starter: new Set<Feature>([]),
  pro: new Set<Feature>(['unlimited_notes', 'workspaces', 'realtime_collab', 'priority_support']),
  business: new Set<Feature>(['unlimited_notes', 'workspaces', 'realtime_collab', 'priority_support', 'sso', 'audit_logs', 'admin_controls', 'dedicated_support']),
  student: new Set<Feature>(['unlimited_notes', 'workspaces', 'realtime_collab', 'student_discount']),
}

export function hasFeature(plan: Plan | undefined, feature: Feature): boolean {
  const p = plan ?? 'starter'
  return PLAN_FEATURES[p]?.has(feature) ?? false
}

export function planLimits(plan: Plan | undefined) {
  const p = plan ?? 'starter'
  return {
    maxNotes: p === 'starter' ? 5 : Infinity,
  }
}