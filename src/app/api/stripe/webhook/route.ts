import { NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { updateUserPlan, findUserBySubscriptionId } from '@/lib/db'

export async function POST(req: Request) {
  const sig = req.headers.get('stripe-signature')
  const secret = process.env.STRIPE_WEBHOOK_SECRET
  if (!sig || !secret) return NextResponse.json({ error: 'Missing signature/secret' }, { status: 400 })

  const raw = await req.text()
  let event
  try {
    event = stripe.webhooks.constructEvent(raw, sig, secret)
  } catch (err: any) {
    return NextResponse.json({ error: `Webhook error: ${err.message}` }, { status: 400 })
  }

  switch (event.type) {
    case 'checkout.session.completed': {
      const session = event.data.object as any
      const userId = session.metadata?.userId
      const plan = session.metadata?.plan
      if (userId && plan) {
        await updateUserPlan(userId, plan, session.customer, session.subscription)
      }
      break
    }
    case 'customer.subscription.deleted': {
      const sub = event.data.object as any
      const user = await findUserBySubscriptionId(sub.id)
      if (user) await updateUserPlan(user.id, 'starter')
      break
    }
    default:
      break
  }

  return NextResponse.json({ received: true })
}