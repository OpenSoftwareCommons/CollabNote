export default function Pricing() {
  const tiers = [
    { name: 'Starter', price: '$0', desc: 'For individuals getting started.', features: ['5 notes', '1 workspace', 'Basic sharing'] },
    { name: 'Pro', price: '$12', desc: 'For growing teams.', features: ['Unlimited notes', 'Unlimited workspaces', 'Real-time collab', 'Priority support'], highlight: true },
    { name: 'Business', price: '$49', desc: 'For organizations.', features: ['SSO', 'Audit logs', 'Admin controls', 'Dedicated support'] },
  ]
  return (
    <main style={{ maxWidth: 1100, margin: '0 auto', padding: '80px 24px' }}>
      <h1 style={{ textAlign: 'center', fontSize: 'clamp(40px, 5vw, 56px)', margin: '0 0 12px', letterSpacing: '-0.03em' }}>
        Simple, transparent pricing.
      </h1>
      <p className="muted" style={{ textAlign: 'center', marginBottom: 48, fontSize: 18 }}>
        Start free. Upgrade when you need more.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24, alignItems: 'stretch' }}>
        {tiers.map((t) => (
          <div key={t.name} className="card" style={{ display: 'flex', flexDirection: 'column', border: t.highlight ? '2px solid var(--accent)' : undefined, position: 'relative' }}>
            {t.highlight && (
              <span style={{ position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)', background: 'var(--accent)', color: '#fff', fontSize: 13, fontWeight: 600, padding: '4px 14px', borderRadius: 980 }}>
                Most popular
              </span>
            )}
            <h3 style={{ margin: '0 0 4px', fontSize: 22 }}>{t.name}</h3>
            <div style={{ fontSize: 44, fontWeight: 700, margin: '8px 0', letterSpacing: '-0.03em' }}>
              {t.price}<span className="muted" style={{ fontSize: 16, fontWeight: 400 }}>/mo</span>
            </div>
            <p className="muted" style={{ margin: '0 0 20px' }}>{t.desc}</p>
            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 24px', flex: 1 }}>
              {t.features.map((f) => <li key={f} style={{ padding: '8px 0', borderBottom: '1px solid var(--border)', fontSize: 15 }}>{f}</li>)}
            </ul>
            <a className={t.highlight ? 'btn primary' : 'btn'} href="/signup" style={{ width: '100%', padding: '12px 0' }}>
              Get started
            </a>
          </div>
        ))}
      </div>
    </main>
  )
}