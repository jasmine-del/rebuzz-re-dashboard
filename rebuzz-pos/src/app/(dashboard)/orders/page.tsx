"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DateRangeFilter } from "@/components/shared/date-range-filter";
import { Search } from "lucide-react";
import { orderHistory } from "@/lib/data/orders";

const statusColors = {
    completed: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
    refunded: "bg-red-500/10 text-red-500 border-red-500/20",
    cancelled: "bg-gray-500/10 text-gray-400 border-gray-500/20",
};

export default function OrdersPage() {
    const [dateRange, setDateRange] = useState("week");
    const [search, setSearch] = useState("");

    const filtered = orderHistory.filter(
        (o) =>
            o.id.toLowerCase().includes(search.toLowerCase()) ||
            o.customer.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Order History</h1>
                    <p className="text-muted-foreground">Browse and search past orders</p>
                </div>
                <DateRangeFilter value={dateRange} onChange={setDateRange} />
            </div>

            <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle>All Orders</CardTitle>
                    <div className="relative w-64">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input placeholder="Search orders..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
                    </div>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Order ID</TableHead><TableHead>Date</TableHead><TableHead>Time</TableHead>
                                <TableHead>Customer</TableHead><TableHead className="text-right">Items</TableHead>
                                <TableHead className="text-right">Total</TableHead><TableHead>Payment</TableHead><TableHead className="text-right">Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filtered.map((o) => (
                                <TableRow key={o.id}>
                                    <TableCell className="font-mono text-xs font-medium">{o.id}</TableCell>
                                    <TableCell>{o.date}</TableCell>
                                    <TableCell className="text-muted-foreground">{o.time}</TableCell>
                                    <TableCell>{o.customer}</TableCell>
                                    <TableCell className="text-right">{o.items}</TableCell>
                                    <TableCell className="text-right font-medium">${o.total.toFixed(2)}</TableCell>
                                    <TableCell><Badge variant="outline">{o.payment}</Badge></TableCell>
                                    <TableCell className="text-right">
                                        <Badge variant="outline" className={statusColors[o.status]}>{o.status}</Badge>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
