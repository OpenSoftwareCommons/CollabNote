import { neon } from '@neondatabase/serverless'
import type { Store, User, Note, Workspace, Presence, Plan } from './types'

function sql() {
  const url = process.env.DATABASE_URL
  if (!url) throw new Error('DATABASE_URL not set')
  return neon(url)
}

let schemaReady = false
async function ensureSchema() {
  if (schemaReady) return
  const s = sql()
  await s`CREATE TABLE IF NOT EXISTS users (id TEXT PRIMARY KEY, name TEXT NOT NULL, email TEXT UNIQUE NOT NULL, password_hash TEXT NOT NULL, created_at BIGINT NOT NULL, plan TEXT NOT NULL DEFAULT 'starter', stripe_customer_id TEXT, stripe_subscription_id TEXT)`
  await s`CREATE TABLE IF NOT EXISTS workspaces (id TEXT PRIMARY KEY, name TEXT NOT NULL, owner_id TEXT NOT NULL, members TEXT[] NOT NULL, created_at BIGINT NOT NULL)`
  await s`CREATE TABLE IF NOT EXISTS notes (id TEXT PRIMARY KEY, title TEXT NOT NULL, content TEXT NOT NULL DEFAULT '', owner_id TEXT NOT NULL, workspace_id TEXT NOT NULL, version INT NOT NULL DEFAULT 1, created_at BIGINT NOT NULL, updated_at BIGINT NOT NULL, collaborators TEXT[] NOT NULL DEFAULT '{}', public_share BOOLEAN NOT NULL DEFAULT FALSE)`
  await s`CREATE TABLE IF NOT EXISTS presence (note_id TEXT NOT NULL, user_id TEXT NOT NULL, name TEXT NOT NULL, last_seen BIGINT NOT NULL, PRIMARY KEY (note_id, user_id))`
  schemaReady = true
}

function rowToUser(r: any): User {
  return { id: r.id, name: r.name, email: r.email, passwordHash: r.password_hash, createdAt: Number(r.created_at), plan: (r.plan as Plan) ?? 'starter', stripeCustomerId: r.stripe_customer_id ?? undefined, stripeSubscriptionId: r.stripe_subscription_id ?? undefined }
}
function rowToWorkspace(r: any): Workspace {
  return { id: r.id, name: r.name, ownerId: r.owner_id, members: r.members ?? [], createdAt: Number(r.created_at) }
}
function rowToNote(r: any): Note {
  return { id: r.id, title: r.title, content: r.content, ownerId: r.owner_id, workspaceId: r.workspace_id, version: r.version, createdAt: Number(r.created_at), updatedAt: Number(r.updated_at), collaborators: r.collaborators ?? [], publicShare: r.public_share }
}

export async function findUserByEmail(email: string) {
  await ensureSchema()
  const s = sql()
  const rows = await s`SELECT * FROM users WHERE LOWER(email) = LOWER(${email})`
  return rows.length ? rowToUser(rows[0]) : null
}
export async function findUserById(id: string) {
  await ensureSchema()
  const s = sql()
  const rows = await s`SELECT * FROM users WHERE id = ${id}`
  return rows.length ? rowToUser(rows[0]) : null
}
export async function findUserBySubscriptionId(subId: string) {
  await ensureSchema()
  const s = sql()
  const rows = await s`SELECT * FROM users WHERE stripe_subscription_id = ${subId}`
  return rows.length ? rowToUser(rows[0]) : null
}
export async function createUser(name: string, email: string, passwordHash: string): Promise<User> {
  await ensureSchema()
  const s = sql()
  const id = crypto.randomUUID()
  const createdAt = Date.now()
  await s`INSERT INTO users (id, name, email, password_hash, created_at, plan) VALUES (${id}, ${name}, ${email}, ${passwordHash}, ${createdAt}, 'starter')`
  const wsId = crypto.randomUUID()
  await s`INSERT INTO workspaces (id, name, owner_id, members, created_at) VALUES (${wsId}, ${name + "'s Workspace"}, ${id}, ${[id]}, ${createdAt})`
  return { id, name, email, passwordHash, createdAt, plan: 'starter' }
}
export async function updateUserPlan(userId: string, plan: Plan, stripeCustomerId?: string, stripeSubscriptionId?: string) {
  await ensureSchema()
  const s = sql()
  await s`UPDATE users SET plan = ${plan}, stripe_customer_id = COALESCE(${stripeCustomerId ?? null}, stripe_customer_id), stripe_subscription_id = COALESCE(${stripeSubscriptionId ?? null}, stripe_subscription_id) WHERE id = ${userId}`
  return true
}
export async function listWorkspacesForUser(userId: string) {
  await ensureSchema()
  const s = sql()
  const rows = await s`SELECT * FROM workspaces WHERE ${userId} = ANY(members)`
  return rows.map(rowToWorkspace)
}
export async function getWorkspace(id: string) {
  await ensureSchema()
  const s = sql()
  const rows = await s`SELECT * FROM workspaces WHERE id = ${id}`
  return rows.length ? rowToWorkspace(rows[0]) : null
}
export async function listNotesForUser(userId: string) {
  await ensureSchema()
  const s = sql()
  const rows = await s`SELECT * FROM notes WHERE owner_id = ${userId} OR ${userId} = ANY(collaborators)`
  return rows.map(rowToNote)
}
export async function getNote(id: string) {
  await ensureSchema()
  const s = sql()
  const rows = await s`SELECT * FROM notes WHERE id = ${id}`
  return rows.length ? rowToNote(rows[0]) : null
}
export async function createNote(ownerId: string, workspaceId: string, title = 'Untitled') {
  await ensureSchema()
  const s = sql()
  const ownerRows = await s`SELECT plan FROM users WHERE id = ${ownerId}`
  const plan = (ownerRows[0]?.plan as Plan) ?? 'starter'
  if (plan === 'starter') {
    const cnt = await s`SELECT COUNT(*)::int AS c FROM notes WHERE owner_id = ${ownerId}`
    if ((cnt[0]?.c ?? 0) >= 5) return { ok: false, reason: 'limit' as const }
  }
  const id = crypto.randomUUID()
  const now = Date.now()
  await s`INSERT INTO notes (id, title, content, owner_id, workspace_id, version, created_at, updated_at, collaborators, public_share) VALUES (${id}, ${title}, '', ${ownerId}, ${workspaceId}, 1, ${now}, ${now}, '{}', FALSE)`
  const rows = await s`SELECT * FROM notes WHERE id = ${id}`
  return { ok: true, note: rowToNote(rows[0]) }
}
export async function updateNote(id: string, patch: Partial<Pick<Note,'title'|'content'>>, expectedVersion?: number) {
  await ensureSchema()
  const s = sql()
  const rows = await s`SELECT * FROM notes WHERE id = ${id}`
  if (!rows.length) return { ok: false, reason: 'not_found' as const }
  const n = rowToNote(rows[0])
  if (expectedVersion !== undefined && n.version !== expectedVersion) {
    return { ok: false, reason: 'conflict' as const, note: n }
  }
  const newTitle = patch.title !== undefined ? patch.title : n.title
  const newContent = patch.content !== undefined ? patch.content : n.content
  const newVersion = n.version + 1
  const now = Date.now()
  await s`UPDATE notes SET title = ${newTitle}, content = ${newContent}, version = ${newVersion}, updated_at = ${now} WHERE id = ${id}`
  const updated = await s`SELECT * FROM notes WHERE id = ${id}`
  return { ok: true, note: rowToNote(updated[0]) }
}
export async function deleteNote(id: string, userId: string) {
  await ensureSchema()
  const s = sql()
  const rows = await s`SELECT owner_id FROM notes WHERE id = ${id}`
  if (!rows.length || rows[0].owner_id !== userId) return false
  await s`DELETE FROM notes WHERE id = ${id}`
  await s`DELETE FROM presence WHERE note_id = ${id}`
  return true
}
export async function shareNote(id: string, userId: string) {
  await ensureSchema()
  const s = sql()
  const rows = await s`SELECT * FROM notes WHERE id = ${id}`
  if (!rows.length || rows[0].owner_id !== userId) return null
  await s`UPDATE notes SET public_share = TRUE WHERE id = ${id}`
  const updated = await s`SELECT * FROM notes WHERE id = ${id}`
  return rowToNote(updated[0])
}
export async function touchPresence(noteId: string, userId: string, name: string) {
  await ensureSchema()
  const s = sql()
  const now = Date.now()
  await s`INSERT INTO presence (note_id, user_id, name, last_seen) VALUES (${noteId}, ${userId}, ${name}, ${now}) ON CONFLICT (note_id, user_id) DO UPDATE SET name = ${name}, last_seen = ${now}`
  await s`DELETE FROM presence WHERE note_id = ${noteId} AND last_seen < ${now - 30000}`
  const rows = await s`SELECT * FROM presence WHERE note_id = ${noteId} AND last_seen >= ${now - 30000}`
  return rows.map((r: any) => ({ userId: r.user_id, name: r.name, lastSeen: Number(r.last_seen) }))
}
export async function getPresence(noteId: string) {
  await ensureSchema()
  const s = sql()
  const now = Date.now()
  const rows = await s`SELECT * FROM presence WHERE note_id = ${noteId} AND last_seen >= ${now - 30000}`
  return rows.map((r: any) => ({ userId: r.user_id, name: r.name, lastSeen: Number(r.last_seen) }))
}