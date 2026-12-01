'use client'
import { useState } from 'react'

export default function Pricing() {
  const [loading, setLoading] = useState<string | null>(null)
  const tiers = [
    { name: 'Starter', price: '$0', desc: 'For individuals getting started.', features: ['5 notes', '1 workspace', 'Basic sharing'], plan: null },
    { name: 'Student', price: '$6', desc: 'For students with a valid .edu email.', features: ['Unlimited notes', 'Unlimited workspaces', 'Real-time collab', 'Student discount'], plan: 'student' },
    { name: 'Pro', price: '$12', desc: 'For growing teams.', features: ['Unlimited notes', 'Unlimited workspaces', 'Real-time collab', 'Priority support'], plan: 'pro', highlight: true },
    { name: 'Business', price: '$49', desc: 'For organizations.', features: ['SSO', 'Audit logs', 'Admin controls', 'Dedicated support'], plan: 'business' },
  ]

  async function checkout(plan: string) {
    setLoading(plan)
    const res = await fetch('/api/stripe/checkout', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ plan }) })
    const data = await res.json()
    setLoading(null)
    if (data.url) window.location.href = data.url
    else alert(data.error || 'Checkout failed')
  }

  return (
    <main style={{ maxWidth: 1100, margin: '0 auto', padding: '60px 24px' }}>
      <h1 style={{ textAlign: 'center', fontSize: 44 }}>Simple, transparent pricing</h1>
      <p className="muted" style={{ textAlign: 'center', marginBottom: 40 }}>Start free. Upgrade when you need more.</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
        {tiers.map((t) => (
          <div key={t.name} className="card" style={{ border: t.highlight ? '2px solid var(--accent)' : undefined }}>
            <h3>{t.name}</h3>
            <div style={{ fontSize: 40, fontWeight: 700, margin: '8px 0' }}>{t.price}<span className="muted" style={{ fontSize: 16 }}>/mo</span></div>
            <p className="muted">{t.desc}</p>
            <ul style={{ listStyle: 'none', padding: 0, margin: '16px 0' }}>
              {t.features.map((f) => <li key={f} style={{ padding: '6px 0' }}>✓ {f}</li>)}
            </ul>
            {t.plan ? (
              <button className="btn primary" style={{ width: '100%' }} disabled={loading === t.plan} onClick={() => checkout(t.plan!)}>
                {loading === t.plan ? 'Redirecting…' : 'Upgrade'}
              </button>
            ) : (
              <a className="btn" href="/signup" style={{ width: '100%', display: 'inline-flex' }}>Get started</a>
            )}
          </div>
        ))}
      </div>
    </main>
  )
}