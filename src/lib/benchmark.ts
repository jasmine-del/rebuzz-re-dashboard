export type CafeSize = "small" | "medium" | "large" | "all"
export type PriceRange = "low" | "medium" | "high" | "all"

export interface BenchmarkSegment {
    size: CafeSize
    priceRange: PriceRange
}

export type BenchmarkMetric = "avgTicket" | "dailyCustomers" | "afternoonSales" | "bundle_take_rate"

export interface BenchmarkResult {
    median: number
    p25: number
    p75: number
    sampleSize: number
}

interface PeerCafe {
    id: string
    size: string
    priceRange: string
    optedOut: boolean
    metrics: Record<BenchmarkMetric, number>
}

// Generate a deterministic mock database of 200 cafes
export const MOCK_PEER_DB: PeerCafe[] = []

function random(min: number, max: number, seed: number) {
    const x = Math.sin(seed) * 10000
    const rand = x - Math.floor(x)
    return min + rand * (max - min)
}

for (let i = 1; i <= 200; i++) {
    const sizeRoll = random(0, 1, i)
    const size = sizeRoll > 0.7 ? "large" : sizeRoll > 0.3 ? "medium" : "small"

    const priceRoll = random(0, 1, i * 2)
    const priceRange = priceRoll > 0.8 ? "high" : priceRoll > 0.4 ? "medium" : "low"

    // Base metrics on size and price to make segments meaningful
    const baseCustomers = size === "large" ? 400 : size === "medium" ? 200 : 100
    const baseTicket = priceRange === "high" ? 18 : priceRange === "medium" ? 12 : 8
    
    // Opt-out rate: ~10%
    const optedOut = random(0, 1, i * 3) < 0.1

    MOCK_PEER_DB.push({
        id: `peer_${i}`,
        size,
        priceRange,
        optedOut,
        metrics: {
            avgTicket: random(baseTicket * 0.8, baseTicket * 1.2, i * 4),
            dailyCustomers: Math.round(random(baseCustomers * 0.7, baseCustomers * 1.3, i * 5)),
            afternoonSales: Math.round(random(baseCustomers * baseTicket * 0.2, baseCustomers * baseTicket * 0.5, i * 6)),
            bundle_take_rate: random(0.15, 0.45, i * 7) // 15% to 45% bundle rate
        }
    })
}

// Our cafe's own data to include in the pool
export const OUR_CAFE_ID = "our_cafe_001"
export const OUR_CAFE_MOCK: PeerCafe = {
    id: OUR_CAFE_ID,
    size: "medium",
    priceRange: "medium",
    optedOut: false, // controlled by UI
    metrics: {
        avgTicket: 11.5,
        dailyCustomers: 215,
        afternoonSales: 640,
        bundle_take_rate: 0.28
    }
}

export const MINIMUM_POOL_SIZE = 5

export function getBenchmark(
    metric: BenchmarkMetric,
    segment: BenchmarkSegment,
    ourCafeOptedOut: boolean
): BenchmarkResult | null {
    if (ourCafeOptedOut) {
        return null // If we opt out, we can't see the benchmark
    }

    // Combine peers with our own data (if we aren't opted out, our data goes into the pool)
    const fullDb = [...MOCK_PEER_DB, { ...OUR_CAFE_MOCK, optedOut: ourCafeOptedOut }]

    const pool = fullDb.filter(cafe => {
        if (cafe.optedOut) return false
        if (segment.size !== "all" && cafe.size !== segment.size) return false
        if (segment.priceRange !== "all" && cafe.priceRange !== segment.priceRange) return false
        return true
    })

    if (pool.length < MINIMUM_POOL_SIZE) {
        return null
    }

    const values = pool.map(c => c.metrics[metric]).sort((a, b) => a - b)
    const sampleSize = values.length

    return {
        median: percentile(values, 50),
        p25: percentile(values, 25),
        p75: percentile(values, 75),
        sampleSize
    }
}

function percentile(sortedArr: number[], p: number): number {
    const index = (p / 100) * (sortedArr.length - 1)
    const lower = Math.floor(index)
    const upper = Math.ceil(index)
    const weight = index - lower

    if (upper >= sortedArr.length) return sortedArr[lower]
    return sortedArr[lower] * (1 - weight) + sortedArr[upper] * weight
}

export function getBenchmarkComparisonLabel(ourValue: number, benchmark: BenchmarkResult | null): "above" | "typical" | "below" | null {
    if (!benchmark) return null
    if (ourValue > benchmark.p75) return "above"
    if (ourValue < benchmark.p25) return "below"
    return "typical"
}
