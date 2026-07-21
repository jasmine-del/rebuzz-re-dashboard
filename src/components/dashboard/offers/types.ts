// ─── Offer type (discount mechanics only, timing is in Step 3) ───────────────

export type OfferType =
  | 'percent'
  | 'rupees'
  | 'b1g1'
  | 'combo'
  | 'free'
  | 'points'
  | 'stamp'

// ─── Discount groups ─────────────────────────────────────────────────────────

export interface DiscountOption {
  id: OfferType
  emoji: string
  label: string
  sublabel: string
}

export interface DiscountGroup {
  label: string
  options: DiscountOption[]
}

export const DISCOUNT_GROUPS: DiscountGroup[] = [
  {
    label: 'Simple discount',
    options: [
      { id: 'percent', emoji: '🎫', label: 'Percentage off', sublabel: '%' },
      { id: 'rupees', emoji: '💰', label: 'Rupee off', sublabel: 'Rs' },
    ],
  },
  {
    label: 'Bundle',
    options: [
      { id: 'b1g1', emoji: '👯', label: 'Buy 1 Get 1 free', sublabel: 'B1G1' },
      { id: 'combo', emoji: '🍔', label: 'Combo deal', sublabel: 'Bundle' },
    ],
  },
  {
    label: 'Reward',
    options: [
      { id: 'free', emoji: '🎁', label: 'Free item', sublabel: 'Gift' },
      { id: 'points', emoji: '⭐', label: 'Bonus points', sublabel: '×' },
      { id: 'stamp', emoji: '☕', label: 'Stamp card', sublabel: '9th free' },
    ],
  },
]

// Which offer types need a numeric amount field
export const NEEDS_VALUE: OfferType[] = ['percent', 'rupees', 'points']
// Which offer types need a free-item name field
export const NEEDS_FREE_ITEM: OfferType[] = ['free']

// ─── Offer state ─────────────────────────────────────────────────────────────

export interface OfferState {
  step: 1 | 2 | 3 | 4
  template: string | null
  // Step 2 — the offer
  offer: OfferType | null
  value: string               // amount for %, Rs, points
  freeItem: string            // item name for Free item offers
  scope: 'all' | 'category' | 'items' | null
  category: string
  items: string[]
  usageLimit: 'unlimited' | 'once' | null
  // Step 3 — who & when
  segment: string | null
  start: string
  end: string
  festivals: string[]
  // Step 4 — share
  channels: string[]
  promoMode: 'auto' | 'custom'
  promoCustom: string
}

export const INITIAL_STATE: OfferState = {
  step: 1,
  template: null,
  offer: null,
  value: '',
  freeItem: '',
  scope: null,
  category: '',
  items: [],
  usageLimit: null,
  segment: null,
  start: '',
  end: '',
  festivals: [],
  channels: [],
  promoMode: 'auto',
  promoCustom: '',
}

// ─── Templates ───────────────────────────────────────────────────────────────

export interface TemplateCard {
  id: string
  emoji: string
  title: string
  desc: string
  preset: Partial<OfferState>
}

export const TEMPLATES: TemplateCard[] = [
  {
    id: 'welcome',
    emoji: '👋',
    title: 'Sign-up offer',
    desc: 'New customers',
    preset: {
      template: 'welcome',
      offer: 'percent',
      value: '10',
      scope: 'all',
      segment: 'new',
      usageLimit: 'once',
      channels: ['whatsapp', 'sms'],
    },
  },
  {
    id: 'loyalty',
    emoji: '⭐',
    title: 'Reward loyalty',
    desc: 'Loyal regulars',
    preset: {
      template: 'loyalty',
      offer: 'points',
      value: '2',
      scope: 'all',
      segment: 'loyal',
      usageLimit: 'unlimited',
      channels: ['viber', 'whatsapp'],
    },
  },
  {
    id: 'festival',
    emoji: '🪁',
    title: 'Festival offer',
    desc: 'Seasonal special',
    preset: {
      template: 'festival',
      offer: 'percent',
      value: '15',
      scope: 'all',
      segment: 'all',
      usageLimit: 'unlimited',
      festivals: ['Dashain'],
      channels: ['viber', 'whatsapp', 'qr'],
    },
  },
  {
    id: 'combo',
    emoji: '🍔',
    title: 'Combo discount',
    desc: 'Menu bundle',
    preset: {
      template: 'combo',
      offer: 'combo',
      scope: 'category',
      category: 'Meals',
      segment: 'all',
      usageLimit: 'unlimited',
      channels: ['qr', 'whatsapp'],
    },
  },
  {
    id: 'b1g1',
    emoji: '👯',
    title: 'Buy 1 Get 1',
    desc: 'Hot Beverages',
    preset: {
      template: 'b1g1',
      offer: 'b1g1',
      scope: 'category',
      category: 'Hot Beverages',
      segment: 'all',
      usageLimit: 'unlimited',
      channels: ['qr', 'sms'],
    },
  },
  {
    id: 'birthday',
    emoji: '🎂',
    title: 'Birthday offer',
    desc: 'Free treat',
    preset: {
      template: 'birthday',
      offer: 'free',
      freeItem: 'slice of cake',
      scope: 'all',
      segment: 'birthday',
      usageLimit: 'once',
      channels: ['whatsapp', 'sms'],
    },
  },
]

// ─── Audience segments ────────────────────────────────────────────────────────

export interface Segment {
  id: string
  iconName: string
  label: string
  count: number
  tag?: string
}

export const SEGMENTS: Segment[] = [
  { id: 'all',      iconName: 'Users',      label: 'Everyone',              count: 1420 },
  { id: 'new',      iconName: 'UserPlus',   label: 'New customers',         count: 74   },
  { id: 'lapsed',   iconName: 'UserMinus',  label: "Haven't visited lately", count: 38,  tag: 'Win back' },
  { id: 'loyal',    iconName: 'Heart',      label: 'Loyal regulars',        count: 210  },
  { id: 'birthday', iconName: 'Gift',       label: 'Birthdays this month',  count: 42   },
  { id: 'vip',      iconName: 'Crown',      label: 'Top spenders',          count: 30   },
  { id: 'referred', iconName: 'Users2',     label: 'Referred by friends',   count: 96   },
  { id: 'high',     iconName: 'TrendingUp', label: 'Big-order guests',      count: 85   },
]

// ─── Channels ────────────────────────────────────────────────────────────────

export interface Channel {
  id: string
  iconName: string
  label: string
  tag?: string
  note?: string
  dimmed?: boolean
}

export const CHANNELS: Channel[] = [
  { id: 'viber',    iconName: 'MessageCircle', label: 'Viber',          tag: 'Popular' },
  { id: 'whatsapp', iconName: 'MessageSquare', label: 'WhatsApp',       tag: 'Popular' },
  { id: 'qr',       iconName: 'QrCode',        label: 'In-store QR',    tag: 'Popular' },
  { id: 'sms',      iconName: 'Smartphone',    label: 'SMS Text'        },
  { id: 'push',     iconName: 'Bell',          label: 'App Push'        },
  { id: 'link',     iconName: 'Link',          label: 'Shareable Link'  },
  { id: 'email',    iconName: 'Mail',          label: 'Email',          note: 'Lower opens for cafes', dimmed: true },
]

// ─── Festivals ────────────────────────────────────────────────────────────────

export const FESTIVALS = [
  { id: 'Dashain',    label: 'Dashain'      },
  { id: 'Tihar',      label: 'Tihar'        },
  { id: 'Teej',       label: 'Teej'         },
  { id: 'New Year BS', label: 'New Year BS' },
  { id: 'Holi',       label: 'Holi'         },
  { id: 'Eid',        label: 'Eid'          },
  { id: 'Christmas',  label: 'Christmas'    },
  { id: 'Valentines', label: "Valentine's"  },
]

// ─── Menu categories (for step 2 scope) ──────────────────────────────────────

export const CATEGORIES = [
  'Hot Beverages',
  'Cold Beverages',
  'Meals',
  'Pastries',
  'Desserts',
]
