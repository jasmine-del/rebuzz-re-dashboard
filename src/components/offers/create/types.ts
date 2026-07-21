export type DealType = 'percent' | 'rupees' | 'bogo' | 'free' | 'combo' | 'points' | 'custom'
export type AppliesTo = 'bill' | 'category' | 'item'
export type ChannelId = 'dinein' | 'foodmandu' | 'pathao' | 'viber'

export interface OfferDraft {
  name: string
  description: string
  deal: {
    type: DealType
    percentOff: number | null // for "percent"
    rupeesOffPaisa: number | null // for "rupees"
    freeItem: string | null // for "free"
    customTitle: string | null // for "custom" or "combo"
    appliesTo: AppliesTo
    appliesDetail: string | null // category/item name
  }
  conditions: {
    minSpendPaisa: number | null
    perCustomerLimit: number | null
    maxDiscountPaisa: number | null // only for percent
    combinable: boolean
  }
  schedule: {
    occasion: string | null // festival id
    startDate: string | null // AD ISO yyyy-mm-dd
    endDate: string | null // AD ISO yyyy-mm-dd
    days: string[] // e.g. ["Fri","Sat"]
    timeStart: string | null // "17:00"
    timeEnd: string | null // "21:00"
  }
  channels: ChannelId[]
  promoCode: string | null
}

export interface FormState {
  name: string
  description: string
  dealType: DealType | null
  percentOff: string
  rupeesOff: string
  freeItem: string
  customTitle: string
  appliesTo: AppliesTo
  appliesDetail: string
  minSpend: string
  perCustomerLimit: string
  maxDiscount: string
  combinable: boolean
  occasion: string | null
  startDate: string
  endDate: string
  days: string[]
  timeStart: string
  timeEnd: string
  channels: ChannelId[]
  promoCode: string
}
