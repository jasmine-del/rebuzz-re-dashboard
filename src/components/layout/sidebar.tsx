"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  ShoppingCart,
  Users,
  Package,
  BarChart3,
  Users2,
  BadgePercent,
  Settings,
  ChevronRight,
  ChevronDown,
  ClipboardList,
  Landmark,
  FileText,
  Receipt,
  ScanLine,
  Brain
} from "lucide-react"
import { cn } from "@/lib/utils"

export function Sidebar() {
  const pathname = usePathname()
  
  const [expanded, setExpanded] = useState<string[]>(['dashboard', 'records'])

  const toggleGroup = (group: string) => {
    setExpanded(prev => 
      prev.includes(group) ? prev.filter(g => g !== group) : [...prev, group]
    )
  }

  const navGroups = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: LayoutDashboard,
      items: [
        { name: "Overview", href: "/", icon: LayoutDashboard },
        { name: "Sales and revenue", href: "/sales", icon: ShoppingCart },
        { name: "Income vs expense", href: "/profit", icon: BarChart3 },
        { name: "Tax analytics", href: "/tax-analytics", icon: Landmark },
        { name: "Inventory", href: "/inventory", icon: Package },
        { name: "AI Insights", href: "/ai-insights", icon: Brain },
        { name: "Live Tables", href: "/tables", icon: LayoutDashboard },
        { name: "Staff", href: "/staff", icon: Users2 },
        { name: "Customers", href: "/customers", icon: Users },
      ]
    },
    {
      id: 'records',
      label: 'Records',
      icon: ClipboardList,
      items: [
        { name: "Order history", href: "/orders", icon: ClipboardList },
        { name: "Products", href: "/products", icon: Package },
      ]
    }
  ]

  const rootItems = [
    { name: "Expense analytics", href: "/expense-analytics", icon: Landmark },
    { name: "Offer settings", href: "/offers/create", icon: BadgePercent },
    { name: "Receipt Ai", href: "/receipt-ai", icon: ScanLine },
  ]

  return (
    <div className="flex flex-col h-full w-64 bg-slate-950 text-slate-50 border-r border-slate-800">
      <div className="p-6">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
          Rebuzz POS
        </h1>
      </div>

      <nav className="flex-1 px-3 space-y-4 overflow-y-auto pb-6 custom-scrollbar">
        
        {/* Dropdown Groups */}
        {navGroups.map((group) => {
          const isExpanded = expanded.includes(group.id)
          const isGroupActive = group.items.some(item => pathname === item.href)

          return (
            <div key={group.id} className="space-y-1">
              <button
                onClick={() => toggleGroup(group.id)}
                className="w-full flex items-center justify-between px-3 py-2 text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-900 rounded-lg transition-colors"
              >
                <div className="flex items-center">
                  <group.icon className="mr-3 h-5 w-5 text-slate-400" />
                  {group.label}
                </div>
                <ChevronDown className={cn("h-4 w-4 transition-transform", isExpanded ? "" : "-rotate-90")} />
              </button>
              
              {isExpanded && (
                <div className="pl-10 space-y-1 mt-1">
                  {group.items.map((item) => {
                    const isActive = pathname === item.href
                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        className={cn(
                          "group flex items-center justify-between px-3 py-2 text-[13px] font-medium rounded-lg transition-all duration-200",
                          isActive
                            ? "bg-blue-600/20 text-blue-400"
                            : "text-slate-400 hover:text-white hover:bg-slate-900"
                        )}
                      >
                        <div className="flex items-center">
                          {item.name}
                        </div>
                      </Link>
                    )
                  })}
                </div>
              )}
            </div>
          )
        })}

        {/* Separator */}
        <div className="h-px w-full bg-slate-800 my-2" />

        {/* Root Level Items */}
        <div className="space-y-1">
          {rootItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "group flex items-center justify-between px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200",
                  isActive
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-900/20"
                    : "text-slate-300 hover:text-white hover:bg-slate-900"
                )}
              >
                <div className="flex items-center">
                  <item.icon className={cn(
                    "mr-3 h-5 w-5",
                    isActive ? "text-white" : "text-slate-400 group-hover:text-slate-300"
                  )} />
                  {item.name}
                </div>
              </Link>
            )
          })}
        </div>

      </nav>

      <div className="p-4 border-t border-slate-800">
        <Link
          href="/settings"
          className={cn(
            "group flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200",
            pathname === "/settings"
              ? "bg-slate-800 text-white"
              : "text-slate-400 hover:text-white hover:bg-slate-900"
          )}
        >
          <Settings className="mr-3 h-5 w-5 text-slate-500 group-hover:text-slate-300" />
          Settings
        </Link>
      </div>
    </div>
  )
}
