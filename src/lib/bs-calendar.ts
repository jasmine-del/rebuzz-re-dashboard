import NepaliDate from 'nepali-date-converter'

/**
 * Formats an AD date string (YYYY-MM-DD) into its Nepali BS equivalent.
 * Returns e.g. "26 Aswin 2083 BS"
 */
export function formatAdToBs(adDateStr: string | null | undefined): string | null {
  if (!adDateStr) return null
  try {
    const jsDate = new Date(`${adDateStr}T00:00:00`)
    if (isNaN(jsDate.getTime())) return null
    const nepaliDate = new NepaliDate(jsDate)
    return `${nepaliDate.format('DD MMMM YYYY')} BS`
  } catch {
    return null
  }
}

/**
 * Converts a JS Date object to ISO YYYY-MM-DD string
 */
function toIsoDate(d: Date): string {
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export interface OccasionItem {
  id: string
  name: string
  emoji: string
  getDates: () => { startDate: string; endDate: string }
}

/**
 * 13 Festival & Occasion Constants with exact dynamic BS date resolutions.
 * Picking one sets occasion, startDate, and endDate.
 */
export const OCCASIONS: OccasionItem[] = [
  {
    id: 'dashain',
    name: 'Dashain',
    emoji: '🌺',
    getDates: () => {
      // Dashain 2083 BS (Ashwin 26 - Kartik 05 BS)
      try {
        const start = new NepaliDate(2083, 5, 26).toJsDate()
        const end = new NepaliDate(2083, 6, 5).toJsDate()
        return { startDate: toIsoDate(start), endDate: toIsoDate(end) }
      } catch {
        return { startDate: '2026-10-12', endDate: '2026-10-21' }
      }
    },
  },
  {
    id: 'tihar',
    name: 'Tihar',
    emoji: '🪔',
    getDates: () => {
      // Tihar 2083 BS (Kartik 15 - Kartik 19 BS)
      try {
        const start = new NepaliDate(2083, 6, 15).toJsDate()
        const end = new NepaliDate(2083, 6, 19).toJsDate()
        return { startDate: toIsoDate(start), endDate: toIsoDate(end) }
      } catch {
        return { startDate: '2026-11-01', endDate: '2026-11-05' }
      }
    },
  },
  {
    id: 'chhath',
    name: 'Chhath',
    emoji: '🌅',
    getDates: () => {
      try {
        const start = new NepaliDate(2083, 6, 29).toJsDate()
        return { startDate: toIsoDate(start), endDate: toIsoDate(start) }
      } catch {
        return { startDate: '2026-11-15', endDate: '2026-11-15' }
      }
    },
  },
  {
    id: 'newyear',
    name: 'Nepali New Year',
    emoji: '🎉',
    getDates: () => {
      // Baisakh 1 BS 2083
      try {
        const date = new NepaliDate(2083, 0, 1).toJsDate()
        return { startDate: toIsoDate(date), endDate: toIsoDate(date) }
      } catch {
        return { startDate: '2026-04-14', endDate: '2026-04-14' }
      }
    },
  },
  {
    id: 'holi',
    name: 'Holi',
    emoji: '🎨',
    getDates: () => {
      try {
        const start = new NepaliDate(2083, 11, 8).toJsDate()
        return { startDate: toIsoDate(start), endDate: toIsoDate(start) }
      } catch {
        return { startDate: '2027-03-22', endDate: '2027-03-22' }
      }
    },
  },
  {
    id: 'teej',
    name: 'Teej',
    emoji: '💃',
    getDates: () => {
      try {
        const start = new NepaliDate(2083, 4, 12).toJsDate()
        return { startDate: toIsoDate(start), endDate: toIsoDate(start) }
      } catch {
        return { startDate: '2026-08-28', endDate: '2026-08-28' }
      }
    },
  },
  {
    id: 'maghe',
    name: 'Maghe Sankranti',
    emoji: '🍠',
    getDates: () => {
      // Magh 1 BS 2083
      try {
        const start = new NepaliDate(2083, 9, 1).toJsDate()
        return { startDate: toIsoDate(start), endDate: toIsoDate(start) }
      } catch {
        return { startDate: '2027-01-15', endDate: '2027-01-15' }
      }
    },
  },
  {
    id: 'losar',
    name: 'Losar',
    emoji: '🏔️',
    getDates: () => {
      try {
        const start = new NepaliDate(2083, 9, 24).toJsDate()
        return { startDate: toIsoDate(start), endDate: toIsoDate(start) }
      } catch {
        return { startDate: '2027-02-07', endDate: '2027-02-07' }
      }
    },
  },
  {
    id: 'buddha',
    name: 'Buddha Jayanti',
    emoji: '🪷',
    getDates: () => {
      try {
        const start = new NepaliDate(2084, 0, 23).toJsDate()
        return { startDate: toIsoDate(start), endDate: toIsoDate(start) }
      } catch {
        return { startDate: '2027-05-20', endDate: '2027-05-20' }
      }
    },
  },
  {
    id: 'shivaratri',
    name: 'Maha Shivaratri',
    emoji: '🔱',
    getDates: () => {
      try {
        const start = new NepaliDate(2083, 10, 22).toJsDate()
        return { startDate: toIsoDate(start), endDate: toIsoDate(start) }
      } catch {
        return { startDate: '2027-03-06', endDate: '2027-03-06' }
      }
    },
  },
  {
    id: 'christmas',
    name: 'Christmas',
    emoji: '🎄',
    getDates: () => ({
      startDate: '2026-12-25',
      endDate: '2026-12-25',
    }),
  },
  {
    id: 'nye',
    name: "New Year's Eve",
    emoji: '🎆',
    getDates: () => ({
      startDate: '2026-12-31',
      endDate: '2027-01-01',
    }),
  },
  {
    id: 'valentine',
    name: 'Valentine',
    emoji: '❤️',
    getDates: () => ({
      startDate: '2027-02-14',
      endDate: '2027-02-14',
    }),
  },
]
