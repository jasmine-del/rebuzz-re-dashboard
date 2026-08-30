"use client"

import React, { useState } from 'react'
import { 
  Paperclip, 
  Receipt, 
  LayoutGrid, 
  Settings, 
  Briefcase, 
  AppWindow, 
  HelpCircle, 
  Fingerprint, 
  Moon, 
  Power,
  ChevronDown
} from 'lucide-react'

export function Sidebar() {
  const [active, setActive] = useState('Receipts')

  const menuItems = [
    { name: 'Sales', icon: Paperclip },
    { name: 'Receipts', icon: Receipt },
    { name: 'Items', icon: LayoutGrid, hasDropdown: true },
    { name: 'Settings', icon: Settings },
    { name: 'Back Office', icon: Briefcase },
    { name: 'Apps', icon: AppWindow },
    { name: 'Support', icon: HelpCircle },
  ]

  const bottomItems = [
    { name: 'Smart Login', icon: Fingerprint, isToggle: false },
    { name: 'Dark Mode', icon: Moon, isToggle: true },
    { name: 'Logout', icon: Power, isToggle: false },
  ]

  return (
    <div className="w-[320px] h-full flex flex-col bg-slate-100/50 p-2 border-r border-slate-200">
      <div className="bg-white rounded-[2rem] p-4 flex-1 flex flex-col shadow-sm border border-slate-100">
        
        {/* User Profile */}
        <div className="flex items-center justify-between mb-8 p-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden relative">
              <div className="w-full h-full bg-slate-300"></div>
            </div>
            <div>
              <p className="text-[15px] font-bold text-slate-800 leading-tight">Alex Richards</p>
              <p className="text-[11px] text-slate-400 font-medium mt-0.5">alex.Richards@***ple.com</p>
            </div>
          </div>
          <button className="text-slate-400 hover:text-slate-600">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
          </button>
        </div>

        {/* Menu Items */}
        <div className="space-y-1.5 flex-1">
          {menuItems.map((item) => {
            const isActive = active === item.name
            return (
              <button
                key={item.name}
                onClick={() => setActive(item.name)}
                className={`w-full flex items-center justify-between px-4 py-3.5 rounded-[1.25rem] transition-colors ${
                  isActive 
                    ? 'bg-[#c5ff54] text-slate-900 shadow-sm' 
                    : 'text-slate-500 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <item.icon className={`w-[22px] h-[22px] ${isActive ? 'text-slate-800' : 'text-slate-400'}`} strokeWidth={2} />
                  <span className={`text-[15px] ${isActive ? 'font-bold' : 'font-semibold'}`}>{item.name}</span>
                </div>
                {item.hasDropdown && (
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                )}
              </button>
            )
          })}
        </div>

        {/* Bottom Actions */}
        <div className="bg-slate-100/70 rounded-[1.5rem] p-2 mt-4 space-y-1">
          {bottomItems.map((item) => (
            <button
              key={item.name}
              className="w-full flex items-center justify-between px-4 py-3.5 rounded-xl hover:bg-white text-slate-500 transition-colors"
            >
              <div className="flex items-center gap-3.5">
                <item.icon className="w-5 h-5 text-slate-400" strokeWidth={2} />
                <span className="text-[14px] font-semibold">{item.name}</span>
              </div>
              {item.isToggle && (
                <div className="w-9 h-5 bg-white rounded-full p-0.5 border border-slate-200 shadow-sm">
                  <div className="w-4 h-4 bg-slate-200 rounded-full"></div>
                </div>
              )}
            </button>
          ))}
        </div>
        
        <div className="mt-4 px-4 text-left">
          <p className="text-[11px] text-slate-400 font-medium">v.2.50</p>
        </div>

      </div>
    </div>
  )
}
