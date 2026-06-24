"use client"

import { useState } from "react"
import { Bell, Search, User, LogOut, Settings as SettingsIcon, HelpCircle, CheckCheck, X, Download, PlusCircle, PackagePlus, Receipt, ListTree } from "lucide-react"
import { Input } from "@/components/ui/input"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { notificationsData, NotificationItem } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

const typeStyles: Record<NotificationItem["type"], { dot: string; bg: string; border: string }> = {
    alert: { dot: "bg-red-500", bg: "bg-red-50", border: "border-l-red-500" },
    warning: { dot: "bg-amber-500", bg: "bg-amber-50", border: "border-l-amber-500" },
    info: { dot: "bg-blue-500", bg: "bg-blue-50", border: "border-l-blue-500" },
    success: { dot: "bg-emerald-500", bg: "bg-emerald-50", border: "border-l-emerald-500" },
}

export function Header() {
    const [notifications, setNotifications] = useState(notificationsData)
    const unread = notifications.filter(n => !n.read).length

    const markAllRead = () => setNotifications(prev => prev.map(n => ({ ...n, read: true })))
    const dismiss = (id: string) => setNotifications(prev => prev.filter(n => n.id !== id))
    const markRead = (id: string) => setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n))

    return (
        <header className="h-16 border-b bg-white flex items-center justify-between px-6 sticky top-0 z-10">
            <div className="flex items-center flex-1 max-w-md">
                <div className="relative w-full">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input
                        placeholder="Search analytics, orders, products..."
                        className="pl-10 bg-slate-50 border-none focus-visible:ring-1 focus-visible:ring-blue-500"
                    />
                </div>
            </div>

            <div className="flex items-center space-x-3">
                {/* ── Global Date Range Picker ── */}
                <div className="hidden md:flex items-center space-x-2 mr-2">
                    <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">Date:</span>
                    <select
                        className="h-8 text-sm bg-white border border-slate-200 rounded-md px-3 text-slate-700 outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
                        defaultValue="today"
                    >
                        <option value="today">Today</option>
                        <option value="yesterday">Yesterday</option>
                        <option value="this_week">This Week</option>
                        <option value="this_month">This Month</option>
                        <option value="last_3_months">Last 3 Months</option>
                        <option value="this_year">This Year</option>
                    </select>
                </div>

                {/* ── Export Button ── */}
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="sm" className="hidden lg:flex shadow-sm">
                            <Download className="h-4 w-4 mr-2" />
                            Export
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuItem className="cursor-pointer">Export as PDF</DropdownMenuItem>
                        <DropdownMenuItem className="cursor-pointer">Export as Excel (.xlsx)</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>

                {/* ── Quick Shortcuts ── */}
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button size="sm" className="bg-blue-600 hover:bg-blue-700 shadow-sm hidden sm:flex">
                            <PlusCircle className="h-4 w-4 mr-2" />
                            Quick Add
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuItem className="cursor-pointer">
                            <PackagePlus className="mr-2 h-4 w-4" /> Add Product
                        </DropdownMenuItem>
                        <DropdownMenuItem className="cursor-pointer">
                            <Receipt className="mr-2 h-4 w-4" /> Add Expense
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="cursor-pointer">
                            <ListTree className="mr-2 h-4 w-4" /> View Inventory
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>

                {/* ── Notification Dropdown ── */}
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="relative text-slate-500 hover:text-slate-900">
                            <Bell className="h-5 w-5" />
                            {unread > 0 && (
                                <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white border-2 border-white">
                                    {unread}
                                </span>
                            )}
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-[380px] p-0" sideOffset={8}>
                        {/* Header */}
                        <div className="flex items-center justify-between px-4 py-3 border-b">
                            <div className="flex items-center gap-2">
                                <Bell className="h-4 w-4 text-slate-600" />
                                <span className="font-semibold text-slate-800">Notifications</span>
                                {unread > 0 && (
                                    <Badge className="bg-red-500 hover:bg-red-500 text-[10px] h-4 px-1.5 rounded-full">
                                        {unread} new
                                    </Badge>
                                )}
                            </div>
                            {unread > 0 && (
                                <Button variant="ghost" size="sm" className="h-7 text-xs text-blue-600 hover:text-blue-700 px-2"
                                    onClick={markAllRead}>
                                    <CheckCheck className="h-3.5 w-3.5 mr-1" />
                                    Mark all read
                                </Button>
                            )}
                        </div>

                        {/* Notification list */}
                        <ScrollArea className="h-[420px]">
                            {notifications.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-40 text-slate-400 text-sm">
                                    <Bell className="h-8 w-8 mb-2 opacity-30" />
                                    All caught up!
                                </div>
                            ) : (
                                <div className="divide-y divide-slate-50">
                                    {notifications.map((n) => {
                                        const s = typeStyles[n.type]
                                        return (
                                            <div
                                                key={n.id}
                                                onClick={() => markRead(n.id)}
                                                className={cn(
                                                    "group flex gap-3 px-4 py-3 border-l-[3px] cursor-pointer transition-colors hover:bg-slate-50",
                                                    s.border,
                                                    n.read ? "opacity-70" : s.bg
                                                )}
                                            >
                                                {/* Dot */}
                                                <div className="mt-1.5 shrink-0">
                                                    <div className={cn("h-2 w-2 rounded-full", s.dot, n.read && "opacity-30")} />
                                                </div>

                                                {/* Content */}
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-center justify-between gap-2 mb-0.5">
                                                        <span className={cn("text-xs font-semibold", n.read ? "text-slate-500" : "text-slate-900")}>
                                                            {n.title}
                                                        </span>
                                                        <span className="text-[10px] text-slate-400 shrink-0">{n.time}</span>
                                                    </div>
                                                    <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">{n.message}</p>
                                                </div>

                                                {/* Dismiss button */}
                                                <button
                                                    className="shrink-0 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity text-slate-300 hover:text-slate-600"
                                                    onClick={(e) => { e.stopPropagation(); dismiss(n.id) }}
                                                >
                                                    <X className="h-3.5 w-3.5" />
                                                </button>
                                            </div>
                                        )
                                    })}
                                </div>
                            )}
                        </ScrollArea>

                        {/* Footer */}
                        <div className="px-4 py-2.5 border-t bg-slate-50/50 flex items-center justify-between">
                            <span className="text-xs text-slate-400">{notifications.length} total notifications</span>
                            <Button variant="ghost" size="sm" className="h-6 text-[11px] text-red-500 hover:text-red-600 px-2"
                                onClick={() => setNotifications([])}>
                                Clear all
                            </Button>
                        </div>
                    </DropdownMenuContent>
                </DropdownMenu>

                {/* ── User Dropdown ── */}
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                            <Avatar className="h-8 w-8">
                                <AvatarImage src="/avatar.png" alt="User" />
                                <AvatarFallback className="bg-blue-100 text-blue-700">JP</AvatarFallback>
                            </Avatar>
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-56" align="end" forceMount>
                        <DropdownMenuLabel className="font-normal">
                            <div className="flex flex-col space-y-1">
                                <p className="text-sm font-medium leading-none">Jasmine Pathak</p>
                                <p className="text-xs leading-none text-muted-foreground">jasmine@rebuzz.pos</p>
                            </div>
                        </DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>
                            <User className="mr-2 h-4 w-4" />
                            <span>Profile</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                            <SettingsIcon className="mr-2 h-4 w-4" />
                            <span>Settings</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                            <HelpCircle className="mr-2 h-4 w-4" />
                            <span>Support</span>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-red-600">
                            <LogOut className="mr-2 h-4 w-4" />
                            <span>Log out</span>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </header>
    )
}
