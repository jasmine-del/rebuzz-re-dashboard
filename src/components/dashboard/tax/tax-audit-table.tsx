"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { auditTableData } from "./data"
import { Button } from "@/components/ui/button"
import { Download, ArrowUpDown } from "lucide-react"

export function TaxAuditTable() {
    const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

    const sortedData = [...auditTableData].sort((a, b) => {
        if (sortOrder === "desc") {
            return b.collected - a.collected;
        }
        return a.collected - b.collected;
    });

    const toggleSort = () => setSortOrder(sortOrder === "desc" ? "asc" : "desc");

    const exportCSV = () => {
        const headers = ["Period ID,Period,Taxable Base,Rate,Collected,Remitted,Balance,Status"];
        const rows = sortedData.map(r => 
            `${r.id},${r.period},${r.base},${r.rateStr},${r.collected},${r.remitted},${r.balance},${r.status}`
        );
        const csvContent = headers.concat(rows).join("\n");
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.setAttribute("href", url);
        link.setAttribute("download", "tax_audit_export.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <Card className="shadow-sm col-span-full">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                <div>
                    <CardTitle>Tax Detail / Audit Log</CardTitle>
                    <CardDescription>Period-by-period breakdown of liabilities and payments</CardDescription>
                </div>
                <Button variant="outline" size="sm" onClick={exportCSV}>
                    <Download className="w-4 h-4 mr-2" />
                    Export CSV
                </Button>
            </CardHeader>
            <CardContent>
                <div className="rounded-md border">
                    <Table>
                        <TableHeader className="bg-slate-50">
                            <TableRow>
                                <TableHead className="font-semibold text-slate-600">Period</TableHead>
                                <TableHead className="font-semibold text-slate-600">Taxable Base</TableHead>
                                <TableHead className="font-semibold text-slate-600 text-center">Rate</TableHead>
                                <TableHead className="font-semibold text-slate-600 text-right cursor-pointer hover:bg-slate-100" onClick={toggleSort}>
                                    <div className="flex items-center justify-end gap-1">
                                        Output VAT
                                        <ArrowUpDown className="w-3 h-3" />
                                    </div>
                                </TableHead>
                                <TableHead className="font-semibold text-slate-600 text-right">Input VAT</TableHead>
                                <TableHead className="font-semibold text-slate-600 text-right">Remitted</TableHead>
                                <TableHead className="font-semibold text-slate-600 text-right">Net Balance</TableHead>
                                <TableHead className="font-semibold text-slate-600 text-center">Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {sortedData.map((row) => (
                                <TableRow key={row.id}>
                                    <TableCell>
                                        <p className="font-medium text-slate-900">{row.period}</p>
                                        <p className="text-xs text-slate-400">{row.id}</p>
                                    </TableCell>
                                    <TableCell className="text-slate-600">Rs {row.base.toLocaleString()}</TableCell>
                                    <TableCell className="text-center text-slate-500 text-sm">{row.rateStr}</TableCell>
                                    <TableCell className="text-right font-semibold text-slate-900">Rs {row.collected.toLocaleString()}</TableCell>
                                    <TableCell className="text-right text-slate-600 font-medium">Rs {row.inputVat?.toLocaleString() || "0"}</TableCell>
                                    <TableCell className="text-right text-emerald-600 font-medium">Rs {row.remitted.toLocaleString()}</TableCell>
                                    <TableCell className="text-right font-bold text-red-600">Rs {row.balance.toLocaleString()}</TableCell>
                                    <TableCell className="text-center">
                                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold ${row.status === 'Filed' ? 'bg-slate-100 text-slate-600' : 'bg-amber-100 text-amber-800'}`}>
                                            {row.status}
                                        </span>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </CardContent>
        </Card>
    )
}
