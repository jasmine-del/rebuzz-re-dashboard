"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { taxRateBreakdownData, totalTaxCollected } from "./data"

export function TaxRateBreakdown() {
    return (
        <Card className="shadow-sm">
            <CardHeader>
                <CardTitle>Tax Rate Breakdown</CardTitle>
                <CardDescription>Sales grouped by the applied tax rate</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Tax Tier</TableHead>
                            <TableHead className="text-right">Taxable Base</TableHead>
                            <TableHead className="text-right">Tax Collected</TableHead>
                            <TableHead className="text-right">% of Total Tax</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {taxRateBreakdownData.map((tier) => (
                            <TableRow key={tier.tier}>
                                <TableCell className="font-medium text-sm text-slate-700">{tier.tier}</TableCell>
                                <TableCell className="text-right text-sm text-slate-500">Rs {tier.base.toLocaleString()}</TableCell>
                                <TableCell className="text-right font-semibold text-emerald-600">Rs {tier.tax.toLocaleString()}</TableCell>
                                <TableCell className="text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                            <div 
                                                className="h-full rounded-full bg-blue-500" 
                                                style={{ width: `${tier.pctOfTotal}%` }} 
                                            />
                                        </div>
                                        <span className="text-xs font-medium text-slate-500 w-8">
                                            {tier.pctOfTotal.toFixed(1)}%
                                        </span>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    )
}
