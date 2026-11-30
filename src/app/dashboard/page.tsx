'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

type Note = { id: string; title: string; updatedAt: number; ownerId: string }

export default function Dashboard() {
  const router = useRouter()
  const [notes, setNotes] = useState<Note[]>([])
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  async function load() {
    const me = await fetch('/api/auth/me').then(r => r.json())
    if (!me.user) { router.push('/login'); return }
    setUser(me.user)
    const data = await fetch('/api/notes').then(r => r.json())
    setNotes(data.notes || [])
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  async function create() {
    const res = await fetch('/api/notes', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title: 'Untitled note' }) })
    const data = await res.json()
    if (data.note) router.push(`/notes/${data.note.id}`)
  }

  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.push('/')
    router.refresh()
  }

  if (loading) return <main style={{ padding: 60, textAlign: 'center' }}><p className="muted">Loading…</p></main>

  return (
    <main style={{ maxWidth: 1100, margin: '0 auto', padding: '48px 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 32, flexWrap: 'wrap', gap: 16 }}>
        <div>
          <p className="muted" style={{ margin: '0 0 4px', fontSize: 14 }}>Dashboard</p>
          <h1 style={{ margin: 0, fontSize: 40, letterSpacing: '-0.03em' }}>Welcome, {user?.name}</h1>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn primary" onClick={create}>+ New note</button>
          <button className="btn" onClick={logout}>Log out</button>
        </div>
      </div>

      {notes.length === 0 && (
        <div className="card" style={{ textAlign: 'center', padding: 60 }}>
          <h3 style={{ margin: '0 0 8px' }}>No notes yet</h3>
          <p className="muted" style={{ margin: '0 0 20px' }}>Create your first note to get started.</p>
          <button className="btn primary" onClick={create}>Create note</button>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
        {notes.map((n) => (
          <a key={n.id} href={`/notes/${n.id}`} className="card" style={{ display: 'block' }}>
            <h3 style={{ margin: '0 0 8px', fontSize: 18 }}>{n.title}</h3>
            <p className="muted" style={{ margin: 0, fontSize: 13 }}>Updated {new Date(n.updatedAt).toLocaleString()}</p>
          </a>
        ))}
      </div>
    </main>
  )
}