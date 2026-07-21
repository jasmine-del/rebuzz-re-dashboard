export type OfferType = 'percent' | 'rupees' | 'b1g1' | 'combo' | 'free' | 'points' | 'happy' | 'stamp' | 'endofday'

export const NEEDS_VALUE: OfferType[] = ['percent', 'rupees', 'points']

export const OFFER_TYPES = [
  { id: 'percent' as OfferType, emoji: '🎫', label: 'Percentage discount' },
  { id: 'rupees' as OfferType, emoji: '💰', label: 'Rupee discount' },
  { id: 'b1g1' as OfferType, emoji: '👯', label: 'Buy 1 Get 1 Free' },
  { id: 'combo' as OfferType, emoji: '🍔', label: 'Combo deal' },
  { id: 'free' as OfferType, emoji: '🎁', label: 'Free item' },
  { id: 'points' as OfferType, emoji: '⭐', label: 'Bonus points' },
  { id: 'happy' as OfferType, emoji: '🕒', label: 'Happy hour' },
  { id: 'stamp' as OfferType, emoji: '☕', label: 'Digital stamp card' },
  { id: 'endofday' as OfferType, emoji: '🌙', label: 'End of day clearance' },
]

export const SEGMENTS = [
  { id: 'all', iconName: 'Users', label: 'All customers', count: 1420 },
  { id: 'new', iconName: 'UserPlus', label: 'New customers', count: 74 },
  { id: 'lapsed', iconName: 'UserMinus', label: 'Lapsed customers', count: 38, tag: 'Win back' },
  { id: 'loyal', iconName: 'Heart', label: 'Loyal regulars', count: 210 },
  { id: 'birthday', iconName: 'Gift', label: 'Upcoming birthdays', count: 42 },
  { id: 'vip', iconName: 'Crown', label: 'VIP top spenders', count: 30 },
  { id: 'referred', iconName: 'Users2', label: 'Referred by friends', count: 96 },
  { id: 'high', iconName: 'TrendingUp', label: 'High ticket average', count: 85 },
]

export interface OfferState {
  offer: OfferType | null
  name: string
  value: string
  maxCap: string
  minOrder: string
  promoMode: 'auto' | 'custom'
  promoCustom: string
  uses: 'unlimited' | 'once' | 'custom' | ''
  scope: 'all' | 'category' | 'items' | null
  category: string
  items: string[]
  segment: string | null
  triggers: string[]
  cal: string // wait, calendar tabs "All" / "Nepali BS"
  festivals: string[]
  start: string
  end: string
  hours: string
  channels: string[]
}

export const INITIAL_STATE: OfferState = {
  offer: null,
  name: '',
  value: '',
  maxCap: '',
  minOrder: '',
  promoMode: 'auto',
  promoCustom: '',
  uses: '',
  scope: null,
  category: '',
  items: [],
  segment: null,
  triggers: [],
  cal: 'all',
  festivals: [],
  start: '',
  end: '',
  hours: '',
  channels: [],
}

export const TEMPLATES: Record<string, Partial<OfferState>> = {
  welcome: {
    offer: 'percent',
    name: 'New Customer Sign Up',
    value: '15',
    maxCap: '300',
    uses: 'once',
    scope: 'all',
    segment: 'new',
    triggers: ['first'],
    channels: ['sms', 'whatsapp']
  },
  loyalty: {
    offer: 'points',
    name: 'Reward Loyalty',
    uses: 'unlimited',
    scope: 'all',
    segment: 'loyal',
    channels: ['push', 'viber']
  },
  festival: {
    offer: 'percent',
    name: 'Festival Special',
    value: '20',
    maxCap: '500',
    uses: 'unlimited',
    scope: 'all',
    segment: 'all',
    festivals: ['Dashain'],
    channels: ['whatsapp', 'viber', 'qr']
  },
  combo: {
    offer: 'combo',
    name: 'Special Combo',
    value: '399',
    uses: 'unlimited',
    scope: 'category',
    segment: 'all',
    channels: ['qr', 'whatsapp']
  },
  b1g1f: {
    offer: 'b1g1',
    name: 'Buy 1 Get 1 Free',
    uses: 'unlimited',
    scope: 'items',
    segment: 'all',
    channels: ['sms', 'qr']
  },
  birthday: {
    offer: 'free',
    name: 'Birthday Treat',
    uses: 'once',
    scope: 'all',
    segment: 'birthday',
    triggers: ['bday'],
    channels: ['sms', 'whatsapp']
  }
}

export function autoCode(state: OfferState): string {
  let base = 'REBUZZ'
  if (state.name) {
    const firstWord = state.name.trim().split(' ')[0].toUpperCase().replace(/[^A-Z0-9]/g, '')
    if (firstWord.length > 0) {
      base = firstWord.substring(0, 8)
    }
  }
  if (state.offer === 'percent' || state.offer === 'rupees') {
    if (state.value) {
      base += state.value
    }
  }
  return base
}

export function currentCode(state: OfferState): string {
  if (state.promoMode === 'custom' && state.promoCustom) {
    return state.promoCustom.toUpperCase().replace(/[^A-Z0-9]/g, '')
  }
  return autoCode(state)
}

export type SectionId = 'offer' | 'basic' | 'product' | 'audience' | 'schedule' | 'channels'

export function isSectionComplete(id: SectionId, state: OfferState): boolean {
  switch (id) {
    case 'offer':
      return !!state.offer
    case 'basic':
      if (!state.name) return false
      if (state.offer && NEEDS_VALUE.includes(state.offer) && !state.value) return false
      return true
    case 'product':
      if (!state.scope) return false
      if (state.scope === 'items' && state.items.length === 0) return false
      if (state.scope === 'category' && !state.category) return false
      return true
    case 'audience':
      return !!state.segment || state.triggers.length > 0
    case 'schedule':
      return !!(state.start && state.end) || state.festivals.length > 0
    case 'channels':
      return state.channels.length > 0
    default:
      return false
  }
}

export function sectionSummary(id: SectionId, state: OfferState): string | null {
  if (!isSectionComplete(id, state)) return null

  switch (id) {
    case 'offer': {
      const type = OFFER_TYPES.find(t => t.id === state.offer)
      return type ? type.label : null
    }
    case 'basic': {
      const parts = []
      if (state.offer === 'percent') parts.push(`${state.value}% off`)
      else if (state.offer === 'rupees') parts.push(`Rs ${state.value} off`)
      else {
        const type = OFFER_TYPES.find(t => t.id === state.offer)
        if (type) parts.push(type.label)
      }
      if (state.maxCap) parts.push(`max Rs ${state.maxCap}`)
      parts.push(`code ${currentCode(state)}`)
      return parts.join(' · ')
    }
    case 'product':
      if (state.scope === 'all') return 'All items'
      if (state.scope === 'category') return state.category || 'Specific category'
      if (state.scope === 'items') return `${state.items.length} item${state.items.length === 1 ? '' : 's'} selected`
      return null
    case 'audience': {
      if (state.segment) {
        const seg = SEGMENTS.find(s => s.id === state.segment)
        if (seg) return `${seg.label} · ${seg.count.toLocaleString()}`
      }
      if (state.triggers.length > 0) return `Automated triggers (${state.triggers.length})`
      return null
    }
    case 'schedule': {
      const parts = []
      if (state.festivals.length > 0) parts.push(state.festivals[0] + (state.festivals.length > 1 ? ' +' : ''))
      if (state.start && state.end) parts.push(`${state.start} – ${state.end}`)
      if (state.hours === 'all') parts.push('all day')
      else if (state.hours) parts.push(state.hours)
      return parts.join(' · ') || 'Scheduled'
    }
    case 'channels':
      return `${state.channels.length} channel${state.channels.length === 1 ? '' : 's'} selected`
  }
}

export function estimateCost(state: OfferState): number {
  if (!state.offer || (!state.segment && state.triggers.length === 0)) return 0
  
  let segmentCount = 0
  if (state.segment) {
    const seg = SEGMENTS.find(s => s.id === state.segment)
    if (seg) segmentCount = seg.count
  } else {
    // arbitrary estimate for triggers
    segmentCount = 100
  }

  const val = Number(state.value) || 0
  const max = Number(state.maxCap) || Infinity
  let perRedemption = 0

  switch (state.offer) {
    case 'percent':
      perRedemption = Math.min((400 * val) / 100, max)
      break
    case 'rupees':
      perRedemption = Math.min(val, 400)
      break
    case 'free':
      perRedemption = 120
      break
    case 'b1g1':
      perRedemption = 400 * 0.45
      break
    case 'combo':
      perRedemption = 400 * 0.20
      break
    case 'happy':
      perRedemption = 400 * 0.15
      break
    case 'stamp':
      perRedemption = 400 * 0.09
      break
    case 'endofday':
      perRedemption = 400 * 0.30
      break
    case 'points':
      perRedemption = 400 * 0.03
      break
  }

  return Math.round(segmentCount * 0.10 * perRedemption)
}
