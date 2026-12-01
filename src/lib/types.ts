export type Plan = 'starter' | 'pro' | 'business' | 'student'

export type User = {
  id: string
  name: string
  email: string
  passwordHash: string
  createdAt: number
  plan: Plan
  stripeCustomerId?: string
  stripeSubscriptionId?: string
}

export type Note = {
  id: string
  title: string
  content: string
  ownerId: string
  workspaceId: string
  version: number
  createdAt: number
  updatedAt: number
  collaborators: string[] // user ids
  publicShare: boolean
}

export type Workspace = {
  id: string
  name: string
  ownerId: string
  members: string[]
  createdAt: number
}

export type Presence = {
  userId: string
  name: string
  lastSeen: number
}

export type Store = {
  users: User[]
  workspaces: Workspace[]
  notes: Note[]
  presence: Record<string, Presence[]> // noteId -> presences
}