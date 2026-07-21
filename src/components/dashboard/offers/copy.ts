import { OfferState, OfferType, SEGMENTS } from './types'

// ─── Money formatting ─────────────────────────────────────────────────────────

export function formatRs(n: number | string): string {
  const num = typeof n === 'string' ? parseFloat(n) : n
  if (isNaN(num)) return 'Rs 0'
  return `Rs ${num.toLocaleString('en-NP')}`
}

// ─── Offer code generation ────────────────────────────────────────────────────

/**
 * Derives a promo code from state context.
 * Priority: festival → audience → amount → fallback
 */
export function generateCode(state: OfferState): string {
  if (state.promoMode === 'custom' && state.promoCustom) {
    return state.promoCustom.toUpperCase().replace(/[^A-Z0-9]/g, '')
  }

  // Festival-derived
  if (state.festivals.length > 0) {
    const fest = state.festivals[0].replace(/\s+/g, '').toUpperCase().substring(0, 8)
    return fest
  }

  // Audience-derived
  const audienceMap: Record<string, string> = {
    new:      'WELCOME',
    birthday: 'BIRTHDAY',
    loyal:    'THANKYOU',
    lapsed:   'HELLO',
    vip:      'VIPONLY',
    referred: 'FRIEND',
  }
  if (state.segment && audienceMap[state.segment]) {
    const base = audienceMap[state.segment]
    const suffix = (state.offer === 'percent' || state.offer === 'rupees') && state.value
      ? state.value
      : ''
    return base + suffix
  }

  // Amount-based fallback
  const offerMap: Record<OfferType, string> = {
    percent: 'SAVE',
    rupees:  'SAVE',
    b1g1:    'B1G1',
    combo:   'COMBO',
    free:    'FREE',
    points:  'POINTS',
    stamp:   'STAMP',
  }
  const base = state.offer ? offerMap[state.offer] : 'REBUZZ'
  const suffix = (state.offer === 'percent' || state.offer === 'rupees') && state.value
    ? state.value
    : ''
  return base + suffix
}

// ─── Offer headline ────────────────────────────────────────────────────────────

/**
 * Short headline for use in preview and share summary.
 * e.g. "15% off the whole menu", "Free slice of cake", "Buy 1 Get 1 free on Hot Beverages"
 */
export function headline(state: OfferState): string {
  const scope = scopePhrase(state)

  switch (state.offer) {
    case 'percent':
      return state.value ? `${state.value}% off ${scope}` : `Percentage off ${scope}`
    case 'rupees':
      return state.value ? `${formatRs(state.value)} off ${scope}` : `Rupee off ${scope}`
    case 'b1g1':
      return `Buy 1 Get 1 free on ${scope}`
    case 'combo':
      return `Combo deal on ${scope}`
    case 'free':
      return state.freeItem
        ? `Free ${state.freeItem}${scope !== 'the whole menu' ? ` with your order` : ''}`
        : `Free item with your order`
    case 'points':
      return state.value
        ? `${state.value}× bonus points on ${scope}`
        : `Bonus points on ${scope}`
    case 'stamp':
      return `Stamp card — 9th visit free`
    default:
      return 'Special offer'
  }
}

function scopePhrase(state: OfferState): string {
  if (state.scope === 'all') return 'the whole menu'
  if (state.scope === 'category' && state.category) return state.category
  if (state.scope === 'items' && state.items.length > 0) {
    return state.items.length === 1
      ? state.items[0]
      : `${state.items.length} items`
  }
  return 'the whole menu'
}

// ─── Full offer message ───────────────────────────────────────────────────────

/**
 * Warm, plain-language Nepali message for Viber/WhatsApp preview.
 */
export function offerLine(state: OfferState): string {
  const code = generateCode(state)
  const h = headline(state)

  let greeting = 'Namaste!'
  if (state.festivals.length > 0) {
    const fest = state.festivals[0]
    greeting = `Happy ${fest}!`
  } else if (state.segment === 'birthday') {
    greeting = 'Wishing you a wonderful birthday!'
  } else if (state.segment === 'new') {
    greeting = 'Welcome to Rebuzz Cafe!'
  }

  let body = `Enjoy ${h} at Rebuzz Cafe.`

  if (state.offer === 'stamp') {
    return `${greeting} Collect stamps every visit — your 9th drink is on us at Rebuzz Cafe.`
  }
  if (state.offer === 'points' && state.value) {
    body = `Earn ${state.value}× bonus points on ${scopePhrase(state)} at Rebuzz Cafe.`
  }

  const codeHint = code
    ? `Show code ${code} at the counter.`
    : ''

  return [greeting, body, codeHint].filter(Boolean).join(' ')
}

// ─── Validity line ────────────────────────────────────────────────────────────

export function validityLine(state: OfferState): string {
  if (state.festivals.length > 0) {
    return `Valid during ${state.festivals[0]}`
  }
  if (state.end) {
    // Format end date nicely
    try {
      const d = new Date(state.end)
      return `Valid until ${d.toLocaleDateString('en-NP', { weekday: 'long', month: 'long', day: 'numeric' })}`
    } catch {
      return `Valid until ${state.end}`
    }
  }
  if (!state.start && !state.end) {
    return 'Valid today'
  }
  return 'Valid while offer lasts'
}

// ─── Plain-language summary (for Share step) ─────────────────────────────────

export function shareSummary(state: OfferState): string {
  if (!state.offer) return 'Choose a discount type to see your offer summary.'

  const seg = SEGMENTS.find(s => s.id === state.segment)
  const audience = seg ? seg.label.toLowerCase() : 'all customers'
  const h = headline(state)
  const code = generateCode(state)
  const validity = validityLine(state)

  const parts: string[] = [
    `This offer gives ${audience} ${h}.`,
    code ? `They use code ${code} at the counter or checkout.` : '',
    `${validity}.`,
  ]

  return parts.filter(Boolean).join(' ')
}
