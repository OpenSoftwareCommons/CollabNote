import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'CollabNote — Collaborative notes for teams',
  description: 'Real-time collaborative notes. Built for teams that ship.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <nav style={{
          position: 'sticky', top: 0, zIndex: 50,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          padding: '12px 32px',
          background: 'rgba(245,245,247,0.72)',
          backdropFilter: 'saturate(180%) blur(20px)',
          WebkitBackdropFilter: 'saturate(180%) blur(20px)',
          borderBottom: '1px solid rgba(0,0,0,0.06)',
        }}>
          <a href="/" style={{ fontWeight: 600, fontSize: 20, letterSpacing: '-0.02em' }}>
            <span style={{ color: 'var(--accent)' }}>Collab</span>Note
          </a>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <a className="btn ghost" href="/pricing">Pricing</a>
            <a className="btn ghost" href="/login">Log in</a>
            <a className="btn primary" href="/signup">Get started</a>
          </div>
        </nav>
        {children}
      </body>
    </html>
  )
}