'use client'
import { Suspense } from 'react'
import { useEffect, useState, useRef } from 'react'
import { useParams, useRouter } from 'next/navigation'

type Note = { id: string; title: string; content: string; version: number; ownerId: string; publicShare: boolean }
type Presence = { userId: string; name: string; lastSeen: number }

function NoteEditorInner() {
  const params = useParams()
  const id = String(params.id)
  const router = useRouter()
  const [note, setNote] = useState<Note | null>(null)
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [version, setVersion] = useState(0)
  const [presence, setPresence] = useState<Presence[]>([])
  const [status, setStatus] = useState('')
  const [saving, setSaving] = useState(false)
  const lastSavedRef = useRef({ title: '', content: '' })
  const dirtyRef = useRef(false)

  // load + poll
  useEffect(() => {
    let alive = true
    async function poll() {
      const res = await fetch(`/api/notes/${id}/collab`)
      if (!res.ok) { if (alive) setStatus('Access denied'); return }
      const data = await res.json()
      if (!alive) return
      const n = data.note as Note
      // only update if not dirty locally
      if (!dirtyRef.current) {
        setNote(n); setTitle(n.title); setContent(n.content); setVersion(n.version)
        lastSavedRef.current = { title: n.title, content: n.content }
      }
      setPresence(data.presence || [])
    }
    poll()
    // presence heartbeat
    const hb = setInterval(() => { fetch(`/api/notes/${id}/collab`, { method: 'POST' }).catch(() => {}) }, 10000)
    const interval = setInterval(poll, 3000)
    return () => { alive = false; clearInterval(hb); clearInterval(interval) }
  }, [id])

  function markDirty() { dirtyRef.current = true }

  async function save() {
    setSaving(true); setStatus('Saving…')
    const res = await fetch(`/api/notes/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, content, version }),
    })
    const data = await res.json()
    setSaving(false)
    if (!res.ok) {
      if (data.note) {
        // conflict: refresh
        setStatus('Conflict — refreshing')
        setNote(data.note); setTitle(data.note.title); setContent(data.note.content); setVersion(data.note.version)
        lastSavedRef.current = { title: data.note.title, content: data.note.content }
        dirtyRef.current = false
      } else {
        setStatus(data.error || 'Save failed')
      }
      return
    }
    setNote(data.note); setVersion(data.note.version)
    lastSavedRef.current = { title, content }
    dirtyRef.current = false
    setStatus('Saved')
    setTimeout(() => setStatus(''), 1500)
  }

  async function share() {
    const res = await fetch(`/api/notes/${id}/share`, { method: 'POST' })
    const data = await res.json()
    if (res.ok) { setStatus('Shared! Link copied.'); navigator.clipboard?.writeText(window.location.origin + `/notes/${id}`) }
    else setStatus(data.error || 'Share failed')
  }

  async function remove() {
    if (!confirm('Delete this note?')) return
    const res = await fetch(`/api/notes/${id}`, { method: 'DELETE' })
    if (res.ok) router.push('/dashboard')
    else { const d = await res.json(); setStatus(d.error || 'Delete failed') }
  }

  if (!note) return <main style={{ padding: 60, textAlign: 'center' }}><p className="muted">Loading…</p></main>

  return (
    <main style={{ maxWidth: 820, margin: '0 auto', padding: '40px 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, gap: 12, flexWrap: 'wrap' }}>
        <input
          className="input"
          style={{ fontSize: 28, fontWeight: 700, flex: 1, border: 'none', background: 'transparent', padding: '8px 0', boxShadow: 'none' }}
          value={title}
          onChange={e => { setTitle(e.target.value); markDirty() }}
          placeholder="Untitled"
        />
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span className="muted" style={{ fontSize: 13 }}>{status}</span>
          <button className="btn primary" onClick={save} disabled={saving}>{saving ? 'Saving…' : 'Save'}</button>
          <button className="btn" onClick={share}>Share</button>
          <button className="btn" onClick={remove} style={{ color: '#d70015' }}>Delete</button>
        </div>
      </div>

      <div style={{ marginBottom: 16, display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
        {presence.map(p => (
          <span key={p.userId} style={{ background: '#e8f0fe', color: 'var(--accent)', padding: '4px 12px', borderRadius: 980, fontSize: 13, fontWeight: 500 }}>
            ● {p.name}
          </span>
        ))}
        {presence.length === 0 && <span className="muted" style={{ fontSize: 13 }}>No one else here</span>}
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <textarea
          className="input"
          style={{ minHeight: 500, fontFamily: 'ui-monospace, SF Mono, Menlo, monospace', lineHeight: 1.6, resize: 'vertical', border: 'none', borderRadius: 0, boxShadow: 'none', background: 'transparent' }}
          value={content}
          onChange={e => { setContent(e.target.value); markDirty() }}
          placeholder="Start writing…"
        />
      </div>

      <p className="muted" style={{ marginTop: 12, fontSize: 12 }}>
        Polling keeps everyone in sync. Version: {version}
      </p>
    </main>
  )
}

export default function NoteEditor() {
  return (
    <Suspense fallback={<div style={{ padding: 60, textAlign: 'center' }}><p className="muted">Loading…</p></div>}>
      <NoteEditorInner />
    </Suspense>
  )
}