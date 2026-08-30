"use client"

import React from 'react'
import { 
  ArrowLeft, 
  X, 
  Search, 
  ScanLine, 
  SlidersHorizontal,
  Banknote,
  CreditCard
} from 'lucide-react'

export function ReceiptsList() {
  const receipts = [
    {
      date: 'Dec 17, 2024 - 10:00 PM',
      items: [
        { id: '#1-1001', amount: '$12.00', time: '7:54 PM', type: 'cash' },
        { id: '#1-1002', amount: '$32.00', time: '7:54 PM', type: 'card' },
        { id: '#1-1003', amount: '$13.00', time: '7:54 PM', type: 'cash' },
        { id: '#1-1004', amount: '$12.00', time: '7:54 PM', type: 'card' },
      ]
    },
    {
      date: 'Dec 18, 2024 - 12:00 PM',
      items: [
        { id: '#1-1001', amount: '$12.00', time: '7:54 PM', type: 'cash' },
        { id: '#1-1002', amount: '$32.00', time: '7:54 PM', type: 'card' },
        { id: '#1-1003', amount: '$13.00', time: '7:54 PM', type: 'cash' },
      ]
    }
  ]

  return (
    <div className="w-full h-full flex flex-col bg-white rounded-[2.5rem] overflow-hidden shadow-sm border-[6px] border-slate-900 max-w-sm mx-auto h-[800px] relative">
      
      {/* Header */}
      <div className="flex items-center justify-between px-6 pt-12 pb-4">
        <button className="w-10 h-10 flex items-center justify-center rounded-full border border-slate-200 text-slate-500 hover:bg-slate-50">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-[17px] font-bold text-slate-900">Receipts</h1>
        <button className="w-10 h-10 flex items-center justify-center rounded-full border border-slate-200 text-slate-500 hover:bg-slate-50">
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Search and Filter */}
      <div className="px-6 pb-6 flex items-center gap-3">
        <div className="flex-1 bg-slate-50 rounded-2xl flex items-center px-4 py-3.5 border border-slate-100">
          <Search className="w-5 h-5 text-slate-400 mr-3" />
          <input 
            type="text" 
            placeholder="Search.." 
            className="bg-transparent border-none outline-none text-[15px] text-slate-800 placeholder:text-slate-400 w-full"
          />
          <ScanLine className="w-5 h-5 text-slate-400 ml-3" />
        </div>
        <button className="w-14 h-[52px] bg-slate-50 rounded-2xl flex items-center justify-center border border-slate-100 hover:bg-slate-100 transition-colors">
          <SlidersHorizontal className="w-5 h-5 text-slate-600" />
        </button>
      </div>

      {/* Receipts List */}
      <div className="flex-1 overflow-y-auto px-6 pb-8 custom-scrollbar">
        <div className="space-y-6">
          {receipts.map((section, idx) => (
            <div key={idx}>
              <div className="flex items-center justify-between mb-3 px-1">
                <h2 className="text-[13px] font-bold text-slate-800">{section.date}</h2>
                <button className="text-[13px] font-semibold text-slate-500 hover:text-slate-800">See All</button>
              </div>
              <div className="space-y-3">
                {section.items.map((item, itemIdx) => (
                  <div 
                    key={itemIdx} 
                    className="bg-white border border-slate-100 rounded-3xl p-4 flex items-center justify-between shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-[1.25rem] bg-slate-50 flex items-center justify-center border border-slate-100">
                        {item.type === 'cash' ? (
                          <Banknote className="w-6 h-6 text-slate-700" strokeWidth={2} />
                        ) : (
                          <CreditCard className="w-6 h-6 text-slate-700" strokeWidth={2} />
                        )}
                      </div>
                      <div>
                        <p className="text-[16px] font-bold text-slate-900">{item.amount}</p>
                        <p className="text-[12px] text-slate-500 font-medium">{item.time}</p>
                      </div>
                    </div>
                    <div className="text-[14px] font-bold text-slate-800 pr-2">
                      {item.id}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Home Indicator */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1/3 h-1.5 bg-slate-900 rounded-full"></div>
    </div>
  )
}
