'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function Signup() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const [loading, setLoading] = useState(false)

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true); setErr('')
    const res = await fetch('/api/auth/signup', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, email, password }) })
    const data = await res.json()
    setLoading(false)
    if (!res.ok) { setErr(data.error || 'Signup failed'); return }
    router.push('/dashboard')
    router.refresh()
  }

  return (
    <main style={{ maxWidth: 400, margin: '80px auto', padding: '0 24px' }}>
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <h1 style={{ fontSize: 36, margin: '0 0 8px', letterSpacing: '-0.03em' }}>Create your account.</h1>
        <p className="muted">Start collaborating in seconds.</p>
      </div>
      <div className="card">
        <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <input className="input" placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
          <input className="input" placeholder="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} required />
          <input className="input" placeholder="Password (min 6)" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
          {err && <div style={{ color: '#d70015', fontSize: 14 }}>{err}</div>}
          <button className="btn primary" disabled={loading} style={{ width: '100%', padding: '12px 0', fontSize: 16 }}>
            {loading ? 'Creating…' : 'Create account'}
          </button>
        </form>
        <p className="muted" style={{ marginTop: 20, textAlign: 'center', fontSize: 14 }}>
          Already have an account? <a href="/login" style={{ color: 'var(--accent)' }}>Sign in</a>
        </p>
      </div>
    </main>
  )
}