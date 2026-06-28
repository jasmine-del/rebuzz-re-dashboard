"use client"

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
  ClipboardList,
  Landmark
} from "lucide-react"
import { cn } from "@/lib/utils"

const navigation = [
  { name: "Overview", href: "/", icon: LayoutDashboard },
  { name: "Profit & Cost", href: "/profit", icon: BarChart3 },
  { name: "Tax", href: "/tax", icon: Landmark },
  { name: "Sales & Revenue", href: "/sales", icon: ShoppingCart },
  { name: "Inventory", href: "/inventory", icon: Package },
  { name: "Customers", href: "/customers", icon: Users },
  { name: "Staff", href: "/staff", icon: Users2 },
  { name: "Order History", href: "/orders", icon: ClipboardList },
  { name: "Offers", href: "/offers/create", icon: BadgePercent },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="flex flex-col h-full w-64 bg-slate-950 text-slate-50 border-r border-slate-800">
      <div className="p-6">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
          Rebuzz POS
        </h1>
      </div>

      <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "group flex items-center justify-between px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200",
                isActive
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-900/20"
                  : "text-slate-400 hover:text-white hover:bg-slate-900"
              )}
            >
              <div className="flex items-center">
                <item.icon className={cn(
                  "mr-3 h-5 w-5",
                  isActive ? "text-white" : "text-slate-500 group-hover:text-slate-300"
                )} />
                {item.name}
              </div>
              {isActive && <ChevronRight className="h-4 w-4" />}
            </Link>
          )
        })}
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
