export default function Home() {
  return (
    <main>
      <section style={{ maxWidth: 980, margin: '0 auto', padding: '100px 24px 60px', textAlign: 'center' }}>
        <p style={{ color: 'var(--accent)', fontWeight: 600, fontSize: 18, margin: '0 0 12px', letterSpacing: '-0.01em' }}>
          CollabNote
        </p>
        <h1 style={{ fontSize: 'clamp(44px, 7vw, 80px)', lineHeight: 1.05, margin: '0 0 20px', fontWeight: 700, letterSpacing: '-0.04em' }}>
          Notes that move<br />with your team.
        </h1>
        <p className="muted" style={{ fontSize: 22, maxWidth: 640, margin: '0 auto 36px', lineHeight: 1.4 }}>
          A real-time collaborative workspace. Write together, comment, and ship docs without the chaos.
        </p>
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
          <a className="btn primary" href="/signup" style={{ padding: '14px 28px', fontSize: 17 }}>Start free</a>
          <a className="btn" href="/pricing" style={{ padding: '14px 28px', fontSize: 17 }}>See pricing</a>
        </div>
      </section>

      <section style={{ maxWidth: 1100, margin: '0 auto', padding: '60px 24px' }}>
        <h2 style={{ fontSize: 'clamp(32px, 4vw, 48px)', textAlign: 'center', margin: '0 0 12px', letterSpacing: '-0.03em' }}>
          Everything you need to ship together.
        </h2>
        <p className="muted" style={{ textAlign: 'center', maxWidth: 600, margin: '0 auto 48px', fontSize: 18 }}>
          Built for teams that move fast.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
          {[
            { t: 'Real-time editing', d: 'See teammates typing live. No refresh needed.' },
            { t: 'Presence & cursors', d: 'Know who is in a note and where they are.' },
            { t: 'Version safety', d: 'Conflict detection prevents overwrites.' },
            { t: 'Shareable links', d: 'Invite anyone with a link. Read or edit.' },
            { t: 'Workspaces', d: 'Organize notes by team or project.' },
            { t: 'Markdown friendly', d: 'Write in plain text, format as you go.' },
          ].map((f) => (
            <div key={f.t} className="card">
              <h3 style={{ margin: '0 0 8px', fontSize: 20 }}>{f.t}</h3>
              <p className="muted" style={{ margin: 0 }}>{f.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ background: '#ffffff', padding: '80px 24px', textAlign: 'center', marginTop: 40 }}>
        <h2 style={{ fontSize: 'clamp(32px, 4vw, 48px)', margin: '0 0 12px', letterSpacing: '-0.03em' }}>
          Trusted by teams who ship fast
        </h2>
        <p className="muted" style={{ maxWidth: 600, margin: '0 auto 32px', fontSize: 18 }}>
          Join thousands of teams already on CollabNote.
        </p>
        <a className="btn primary" href="/signup" style={{ padding: '14px 28px', fontSize: 17 }}>Create your workspace</a>
      </section>
    </main>
  )
}