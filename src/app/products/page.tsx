"use client"

import React from "react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Edit, Trash2, Plus, Search, Filter } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"

const MOCK_PRODUCTS = [
  { id: 1, desc: "Classic Latte - Medium", price: 4.50, tax: "13% VAT", stock: 120, status: "In Stock" },
  { id: 2, desc: "Almond Croissant", price: 3.75, tax: "13% VAT", stock: 8, status: "Low Stock" },
  { id: 3, desc: "Matcha Powder (500g)", price: 24.00, tax: "13% VAT", stock: 45, status: "In Stock" },
  { id: 4, desc: "Avocado Toast", price: 8.50, tax: "0% VAT", stock: 30, status: "In Stock" },
  { id: 5, desc: "Oat Milk Carton (1L)", price: 4.00, tax: "13% VAT", stock: 0, status: "Out of Stock" },
]

export default function ProductsPage() {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Products Record</h1>
          <p className="text-sm text-slate-500 mt-1">Manage your item catalog, pricing, and stock levels.</p>
        </div>
        <Button className="bg-[#2F6BED] hover:bg-blue-700">
          <Plus className="w-4 h-4 mr-2" /> Add Product
        </Button>
      </div>

      {/* Toolbar */}
      <Card className="p-4 flex flex-col sm:flex-row gap-4 border-slate-200 shadow-sm">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <Input placeholder="Search by description or SKU..." className="pl-9 bg-slate-50 border-slate-200" />
        </div>
        <Button variant="outline" className="text-slate-600 gap-2">
          <Filter className="w-4 h-4" /> Filter
        </Button>
      </Card>

      {/* Data Table */}
      <Card className="border-slate-200 shadow-sm overflow-hidden bg-white">
        <Table>
          <TableHeader className="bg-slate-50 border-b border-slate-100">
            <TableRow>
              <TableHead className="w-16 font-semibold">S.No</TableHead>
              <TableHead className="font-semibold">Product</TableHead>
              <TableHead className="font-semibold">Price</TableHead>
              <TableHead className="font-semibold">Tax</TableHead>
              <TableHead className="font-semibold">Stock</TableHead>
              <TableHead className="text-right font-semibold">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {MOCK_PRODUCTS.map((prod, index) => (
              <TableRow key={prod.id} className="hover:bg-slate-50/50 transition-colors group">
                <TableCell className="font-medium text-slate-500">{index + 1}</TableCell>
                <TableCell>
                  <span className="font-medium text-slate-900">{prod.desc}</span>
                </TableCell>
                <TableCell>${prod.price.toFixed(2)}</TableCell>
                <TableCell className="text-slate-500 text-sm">{prod.tax}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-slate-700">{prod.stock}</span>
                    <Badge
                      variant="secondary"
                      className={`text-[10px] px-1.5 py-0 border-none ${prod.stock === 0 ? 'bg-red-100 text-red-700' :
                          prod.stock < 15 ? 'bg-amber-100 text-amber-700' :
                            'bg-emerald-100 text-emerald-700'
                        }`}
                    >
                      {prod.status}
                    </Badge>
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-blue-600 hover:text-blue-700 hover:bg-blue-50">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-red-600 hover:text-red-700 hover:bg-red-50">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

    </div>
  )
}
