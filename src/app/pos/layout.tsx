"use client"

import React, { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Sidebar } from '@/components/pos/Sidebar'

export default function PosLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [drawerOpen, setDrawerOpen] = useState(false)

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      {/* 
        This is a demo container that simulates the application environment.
        In a real app, this might be full width/height.
      */}
      <div className="w-full max-w-[1200px] h-[900px] bg-slate-200/50 rounded-[3rem] p-4 lg:p-8 flex gap-8 relative overflow-hidden border border-slate-200">
        
        {/* Mobile Header (Hamburger) */}
        <div className="lg:hidden absolute top-8 left-8 z-50">
          <button 
            onClick={() => setDrawerOpen(true)}
            className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center text-slate-800 border border-slate-100"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Sidebar (Desktop) */}
        <div className="hidden lg:block w-[320px] h-full shrink-0">
          <Sidebar />
        </div>

        {/* Sidebar Drawer (Mobile) */}
        {drawerOpen && (
          <div className="fixed inset-0 z-[100] lg:hidden flex">
            {/* Backdrop */}
            <div 
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
              onClick={() => setDrawerOpen(false)}
            />
            {/* Drawer */}
            <div className="relative w-fit h-full p-4 animate-in slide-in-from-left duration-300">
              <button 
                onClick={() => setDrawerOpen(false)}
                className="absolute top-8 right-8 z-50 w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center text-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
              <Sidebar />
            </div>
          </div>
        )}

        {/* Main Content Area */}
        <div className="flex-1 h-full relative">
          {children}
        </div>
      </div>
    </div>
  )
}
