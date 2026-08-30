"use client"

import React from 'react'
import { ReceiptsList } from '@/components/pos/ReceiptsList'

export default function PosPage() {
  return (
    <div className="w-full h-full flex items-center justify-center pt-16 lg:pt-0">
      <ReceiptsList />
    </div>
  )
}
