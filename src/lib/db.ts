import * as json from './db.json'
import * as neon from './db.neon'

const useNeon = !!process.env.DATABASE_URL

function pick<K extends keyof typeof json>(name: K) {
  return (useNeon ? (neon as any)[name] : (json as any)[name]) as (typeof json)[K]
}

export const findUserByEmail = pick('findUserByEmail')
export const findUserById = pick('findUserById')
export const findUserBySubscriptionId = pick('findUserBySubscriptionId')
export const createUser = pick('createUser')
export const updateUserPlan = pick('updateUserPlan')
export const listWorkspacesForUser = pick('listWorkspacesForUser')
export const getWorkspace = pick('getWorkspace')
export const listNotesForUser = pick('listNotesForUser')
export const getNote = pick('getNote')
export const createNote = pick('createNote')
export const updateNote = pick('updateNote')
export const deleteNote = pick('deleteNote')
export const shareNote = pick('shareNote')
export const touchPresence = pick('touchPresence')
export const getPresence = pick('getPresence')
export const newId = json.newId
export const withStore = json.withStore