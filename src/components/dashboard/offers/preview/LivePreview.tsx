'use client'

import React, { useState } from 'react'
import { MessageCircle, Smartphone, ImageIcon, Truck, Monitor } from 'lucide-react'
import { OfferState } from '../types'
import { MessageMock } from './MessageMock'
import { SmsMock } from './SmsMock'
import { PosterMock } from './PosterMock'
import { DeliveryMock } from './DeliveryMock'

interface Props {
  state: OfferState
}

type PreviewTab = 'message' | 'sms' | 'poster' | 'delivery'

const ALWAYS_TABS: { id: PreviewTab; label: string; Icon: React.ElementType }[] = [
  { id: 'message',  label: 'Message',   Icon: MessageCircle },
  { id: 'sms',      label: 'SMS',        Icon: Smartphone   },
  { id: 'poster',   label: 'In-store',   Icon: ImageIcon    },
  { id: 'delivery', label: 'Delivery',   Icon: Truck        },
]

export function LivePreview({ state }: Props) {
  const [activeTab, setActiveTab] = useState<PreviewTab>('message')
  const [deviceView, setDeviceView] = useState<'desktop' | 'mobile'>('desktop')

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 bg-slate-50/50">
        <div>
          <p className="text-[13px] font-semibold text-slate-800 leading-tight">What your customer sees</p>
          <p className="text-[11px] text-slate-500 mt-0.5">Updates as you build. Nothing is sent yet.</p>
        </div>
        <div className="flex bg-slate-200/50 p-0.5 rounded-lg border border-slate-200/50">
          <button 
            onClick={() => setDeviceView('desktop')}
            className={`p-1.5 rounded-md transition-colors ${deviceView === 'desktop' ? 'bg-white shadow-sm text-slate-800' : 'text-slate-500 hover:text-slate-700'}`}
          >
            <Monitor className="w-4 h-4" />
          </button>
          <button 
            onClick={() => setDeviceView('mobile')}
            className={`p-1.5 rounded-md transition-colors ${deviceView === 'mobile' ? 'bg-white shadow-sm text-slate-800' : 'text-slate-500 hover:text-slate-700'}`}
          >
            <Smartphone className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Tab bar */}
      <div className="flex border-b border-slate-100 overflow-x-auto">
        {ALWAYS_TABS.map((tab) => {
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              id={`preview-tab-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 px-4 py-2.5 text-[12px] font-medium whitespace-nowrap border-b-2 transition-all ${
                isActive
                  ? 'border-blue-500 text-blue-600 bg-blue-50/50'
                  : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50'
              }`}
            >
              <tab.Icon className="w-3.5 h-3.5" />
              {tab.label}
            </button>
          )
        })}
      </div>

      {/* Preview content */}
      <div className={`p-5 ${deviceView === 'mobile' ? 'max-w-[375px] mx-auto border-x border-slate-100 min-h-[600px] shadow-sm my-8 rounded-[2rem] border-y' : ''}`}>
        {activeTab === 'message'  && <MessageMock  state={state} />}
        {activeTab === 'sms'      && <SmsMock      state={state} />}
        {activeTab === 'poster'   && <PosterMock   state={state} />}
        {activeTab === 'delivery' && <DeliveryMock state={state} />}
      </div>
    </div>
  )
}
