import Stripe from 'stripe'

let _stripe: Stripe | null = null

export function getStripe(): Stripe {
  if (_stripe) return _stripe
  const key = process.env.STRIPE_SECRET_KEY
  if (!key) throw new Error('STRIPE_SECRET_KEY not set')
  _stripe = new Stripe(key)
  return _stripe
}

export const stripe = {
  get checkout() { return getStripe().checkout },
  get webhooks() { return getStripe().webhooks },
}

export const PLANS = {
  get pro() { return process.env.STRIPE_PRICE_PRO || '' },
  get business() { return process.env.STRIPE_PRICE_BUSINESS || '' },
  get student() { return process.env.STRIPE_PRICE_STUDENT || '' },
}