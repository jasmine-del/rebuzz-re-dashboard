"use client";

import { Bell, Search, Info, AlertTriangle, CheckCircle2, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { notifications } from "@/lib/data/notifications";

const notificationIcons = {
    info: Info,
    warning: AlertTriangle,
    success: CheckCircle2,
    error: X,
};

const notificationColors = {
    info: "text-blue-500",
    warning: "text-amber-500",
    success: "text-emerald-500",
    error: "text-red-500",
};

export function Header() {
    const unreadCount = notifications.filter(n => !n.read).length;

    return (
        <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-card/80 backdrop-blur-sm px-6">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                    placeholder="Search products, orders, customers..."
                    className="pl-9 bg-muted/50"
                />
            </div>

            <div className="flex items-center gap-3 ml-auto">
                {/* Notifications */}
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="relative">
                            <Bell className="h-4 w-4" />
                            {unreadCount > 0 && (
                                <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-[10px]">
                                    {unreadCount}
                                </Badge>
                            )}
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-80">
                        <DropdownMenuLabel className="flex items-center justify-between">
                            Notifications
                            {unreadCount > 0 && <Badge variant="secondary" className="text-[10px]">{unreadCount} New</Badge>}
                        </DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <div className="max-h-[400px] overflow-y-auto">
                            {notifications.length === 0 ? (
                                <div className="p-4 text-center text-sm text-muted-foreground">No notifications</div>
                            ) : (
                                notifications.map((n) => {
                                    const Icon = notificationIcons[n.type];
                                    return (
                                        <DropdownMenuItem key={n.id} className="flex flex-col items-start gap-1 p-3 cursor-pointer">
                                            <div className="flex items-center gap-2 w-full">
                                                <Icon className={`h-4 w-4 ${notificationColors[n.type]}`} />
                                                <span className="font-medium text-sm">{n.title}</span>
                                                <span className="text-[10px] text-muted-foreground ml-auto">{n.time}</span>
                                            </div>
                                            <p className="text-xs text-muted-foreground line-clamp-2 pl-6">
                                                {n.message}
                                            </p>
                                            {!n.read && <div className="h-1.5 w-1.5 rounded-full bg-primary mt-1 self-end" />}
                                        </DropdownMenuItem>
                                    );
                                })
                            )}
                        </div>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="justify-center text-xs text-primary font-medium">
                            View all notifications
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>

                {/* Profile */}
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="flex items-center gap-2 px-2">
                            <Avatar className="h-8 w-8">
                                <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                                    JP
                                </AvatarFallback>
                            </Avatar>
                            <span className="text-sm font-medium hidden md:inline-block">
                                Admin
                            </span>
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48">
                        <DropdownMenuLabel>My Account</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>Profile</DropdownMenuItem>
                        <DropdownMenuItem>Settings</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>Log out</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </header>
    );
}
