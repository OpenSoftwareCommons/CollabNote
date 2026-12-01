import { promises as fs } from 'fs'
import path from 'path'
import { randomUUID } from 'crypto'
import type { Store, User, Note, Workspace, Presence, Plan } from './types'

const DATA_DIR = path.join(process.cwd(), 'data')
const STORE_FILE = path.join(DATA_DIR, 'store.json')

const emptyStore: Store = { users: [], workspaces: [], notes: [], presence: {} }

let lock: Promise<void> = Promise.resolve()

async function ensureDir() {
  try { await fs.mkdir(DATA_DIR, { recursive: true }) } catch {}
}

async function readStore(): Promise<Store> {
  await ensureDir()
  try {
    const raw = await fs.readFile(STORE_FILE, 'utf8')
    const parsed = JSON.parse(raw) as Store
    return { ...emptyStore, ...parsed }
  } catch {
    return { ...emptyStore }
  }
}

async function writeStore(store: Store) {
  await ensureDir()
  await fs.writeFile(STORE_FILE, JSON.stringify(store, null, 2), 'utf8')
}

export async function withStore<T>(fn: (store: Store) => T | Promise<T>): Promise<T> {
  let release: () => void
  const wait = lock
  lock = new Promise((res) => { release = res })
  await wait
  try {
    const store = await readStore()
    const result = await fn(store)
    await writeStore(store)
    return result
  } finally {
    release!()
  }
}

export function newId() { return randomUUID() }

export async function findUserByEmail(email: string) {
  const store = await readStore()
  return store.users.find(u => u.email.toLowerCase() === email.toLowerCase()) ?? null
}

export async function findUserById(id: string) {
  const store = await readStore()
  return store.users.find(u => u.id === id) ?? null
}

export async function findUserBySubscriptionId(subId: string) {
  const store = await readStore()
  return store.users.find(u => u.stripeSubscriptionId === subId) ?? null
}

export async function createUser(name: string, email: string, passwordHash: string): Promise<User> {
  return withStore((store) => {
    const u: User = { id: newId(), name, email, passwordHash, createdAt: Date.now(), plan: 'starter' }
    store.users.push(u)
    const ws: Workspace = { id: newId(), name: `${name}'s Workspace`, ownerId: u.id, members: [u.id], createdAt: Date.now() }
    store.workspaces.push(ws)
    return u
  })
}

export async function updateUserPlan(userId: string, plan: Plan, stripeCustomerId?: string, stripeSubscriptionId?: string) {
  return withStore((store) => {
    const u = store.users.find(x => x.id === userId)
    if (!u) return false
    u.plan = plan
    if (stripeCustomerId) u.stripeCustomerId = stripeCustomerId
    if (stripeSubscriptionId) u.stripeSubscriptionId = stripeSubscriptionId
    return true
  })
}

export async function listWorkspacesForUser(userId: string) {
  const store = await readStore()
  return store.workspaces.filter(w => w.members.includes(userId))
}

export async function getWorkspace(id: string) {
  const store = await readStore()
  return store.workspaces.find(w => w.id === id) ?? null
}

export async function listNotesForUser(userId: string) {
  const store = await readStore()
  return store.notes.filter(n => n.ownerId === userId || n.collaborators.includes(userId))
}

export async function getNote(id: string) {
  const store = await readStore()
  return store.notes.find(n => n.id === id) ?? null
}

export async function createNote(ownerId: string, workspaceId: string, title = 'Untitled') {
  return withStore((store) => {
    const owner = store.users.find(u => u.id === ownerId)
    if (owner && (owner.plan ?? 'starter') === 'starter') {
      const count = store.notes.filter(n => n.ownerId === ownerId).length
      if (count >= 5) return { ok: false, reason: 'limit' as const }
    }
    const n: Note = {
      id: newId(), title, content: '', ownerId, workspaceId, version: 1,
      createdAt: Date.now(), updatedAt: Date.now(), collaborators: [], publicShare: false,
    }
    store.notes.push(n)
    return { ok: true, note: n }
  })
}

export async function updateNote(id: string, patch: Partial<Pick<Note,'title'|'content'>>, expectedVersion?: number) {
  return withStore((store) => {
    const n = store.notes.find(x => x.id === id)
    if (!n) return { ok: false, reason: 'not_found' as const }
    if (expectedVersion !== undefined && n.version !== expectedVersion) {
      return { ok: false, reason: 'conflict' as const, note: n }
    }
    if (patch.title !== undefined) n.title = patch.title
    if (patch.content !== undefined) n.content = patch.content
    n.version += 1
    n.updatedAt = Date.now()
    return { ok: true, note: n }
  })
}

export async function deleteNote(id: string, userId: string) {
  return withStore((store) => {
    const idx = store.notes.findIndex(n => n.id === id)
    if (idx === -1) return false
    if (store.notes[idx].ownerId !== userId) return false
    store.notes.splice(idx, 1)
    delete store.presence[id]
    return true
  })
}

export async function shareNote(id: string, userId: string) {
  return withStore((store) => {
    const n = store.notes.find(x => x.id === id)
    if (!n || n.ownerId !== userId) return null
    n.publicShare = true
    return n
  })
}

export async function touchPresence(noteId: string, userId: string, name: string) {
  return withStore((store) => {
    const list = store.presence[noteId] ?? []
    const filtered = list.filter(p => p.userId !== userId)
    filtered.push({ userId, name, lastSeen: Date.now() })
    const now = Date.now()
    store.presence[noteId] = filtered.filter(p => now - p.lastSeen < 30000)
    return store.presence[noteId]
  })
}

export async function getPresence(noteId: string) {
  const store = await readStore()
  const now = Date.now()
  const list = (store.presence[noteId] ?? []).filter(p => now - p.lastSeen < 30000)
  return list
}