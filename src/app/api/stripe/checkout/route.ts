import { NextResponse } from 'next/server'
import { getCurrentUserId } from '@/lib/auth'
import { findUserById } from '@/lib/db'
import { stripe, PLANS } from '@/lib/stripe'

export async function POST(req: Request) {
  const userId = await getCurrentUserId()
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const user = await findUserById(userId)
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await req.json().catch(() => ({}))
  const plan = body.plan === 'business' ? 'business' : body.plan === 'student' ? 'student' : 'pro'
  const priceId = PLANS[plan]
  if (!priceId) return NextResponse.json({ error: 'Stripe not configured' }, { status: 500 })

  const session = await stripe.checkout.sessions.create({
    mode: 'subscription',
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/dashboard?checkout=success`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/pricing?checkout=cancel`,
    customer_email: user.email,
    metadata: { userId: user.id, plan },
  })

  return NextResponse.json({ url: session.url })
}