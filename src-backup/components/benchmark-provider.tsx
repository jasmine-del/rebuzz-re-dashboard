"use client"

import React, { createContext, useContext, useState } from "react"
import { CafeSize, PriceRange, BenchmarkSegment } from "@/lib/benchmark"

interface BenchmarkContextType {
    optedOut: boolean
    setOptedOut: (val: boolean) => void
    segment: BenchmarkSegment
    setSegment: (segment: BenchmarkSegment) => void
}

const BenchmarkContext = createContext<BenchmarkContextType | undefined>(undefined)

export function BenchmarkProvider({ children }: { children: React.ReactNode }) {
    const [optedOut, setOptedOut] = useState(false)
    const [segment, setSegment] = useState<BenchmarkSegment>({ size: "all", priceRange: "all" })

    return (
        <BenchmarkContext.Provider value={{ optedOut, setOptedOut, segment, setSegment }}>
            {children}
        </BenchmarkContext.Provider>
    )
}

export function useBenchmark() {
    const context = useContext(BenchmarkContext)
    if (context === undefined) {
        throw new Error("useBenchmark must be used within a BenchmarkProvider")
    }
    return context
}
