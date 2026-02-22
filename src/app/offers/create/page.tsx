"use client"

import { useState } from "react"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import {
    BadgePercent,
    Calendar,
    Save,
    Trash2,
    Plus,
    ArrowLeft,
    Search,
    CheckCircle2
} from "lucide-react"
import Link from "next/link"

export default function CreateOfferPage() {
    const [step, setStep] = useState(1)
    const [offerName, setOfferName] = useState("")
    const [discountType, setDiscountType] = useState("percentage")

    return (
        <div className="max-w-4xl mx-auto space-y-6 pt-4 animate-in slide-in-from-bottom-2 duration-500">
            <div className="flex items-center space-x-4 mb-6">
                <Button variant="ghost" size="sm" asChild className="h-8 px-2">
                    <Link href="/">
                        <ArrowLeft className="h-4 w-4 mr-1" />
                        Back to Dashboard
                    </Link>
                </Button>
                <div className="h-4 w-px bg-slate-200" />
                <h2 className="text-xl font-bold text-slate-900">Create New Campaign</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Basic Information</CardTitle>
                            <CardDescription>Give your campaign a name and select the type of offer.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="name">Campaign Name</Label>
                                <Input
                                    id="name"
                                    placeholder="e.g. Summer Coffee Blast"
                                    value={offerName}
                                    onChange={(e) => setOfferName(e.target.value)}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>Discount Type</Label>
                                    <Select value={discountType} onValueChange={setDiscountType}>
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="percentage">Percentage (%)</SelectItem>
                                            <SelectItem value="fixed">Fixed Amount ($)</SelectItem>
                                            <SelectItem value="bogo">Buy One Get One</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label>Value</Label>
                                    <Input type="number" placeholder={discountType === 'percentage' ? "20" : "5.00"} />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Target Audience</CardTitle>
                            <CardDescription>Select which customers will receive this offer.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label>Segment</Label>
                                <Select defaultValue="all">
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">All Customers</SelectItem>
                                        <SelectItem value="at-risk">At-Risk Customers (Inactive 10+ days)</SelectItem>
                                        <SelectItem value="top">Top 10% Spenders</SelectItem>
                                        <SelectItem value="new">First-time Visitors</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="p-4 border border-dashed rounded-lg bg-slate-50 flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                    <Search className="h-5 w-5 text-slate-400" />
                                    <span className="text-sm text-slate-500">Search for specific individual customers...</span>
                                </div>
                                <Button variant="outline" size="sm">Add Manually</Button>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Schedule & Duration</CardTitle>
                            <CardDescription>When should this offer be active?</CardDescription>
                        </CardHeader>
                        <CardContent className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>Start Date</Label>
                                <div className="relative">
                                    <Calendar className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                                    <Input className="pl-10" type="date" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label>End Date</Label>
                                <div className="relative">
                                    <Calendar className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                                    <Input className="pl-10" type="date" />
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter className="bg-slate-50 border-t py-4">
                            <div className="flex items-center text-sm text-slate-500 italic">
                                <BadgePercent className="h-4 w-4 mr-2" />
                                Scheduled campaigns automatically expire at 11:59 PM on the end date.
                            </div>
                        </CardFooter>
                    </Card>
                </div>

                <div className="space-y-6">
                    <Card className="sticky top-24 bg-blue-600 text-white border-none shadow-xl shadow-blue-500/20">
                        <CardHeader>
                            <CardTitle className="text-white">Offer Preview</CardTitle>
                            <CardDescription className="text-blue-100">This is how it looks for customers</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="bg-white rounded-xl p-6 text-slate-900 shadow-inner">
                                <div className="flex justify-between items-start mb-4">
                                    <Badge className="bg-blue-600">Exclusive</Badge>
                                    <span className="text-xs text-slate-400 font-medium font-mono uppercase">Rebuzz Rewards</span>
                                </div>
                                <h3 className="text-2xl font-black mb-1">
                                    {offerName || "Untitled Offer"}
                                </h3>
                                <p className="text-sm text-slate-500 mb-6">
                                    Enjoy {discountType === 'percentage' ? '20% OFF' : discountType === 'fixed' ? '$5 OFF' : 'BOGO'} on your next visit!
                                </p>
                                <div className="w-full h-12 bg-slate-100 border-2 border-dashed border-slate-300 rounded-lg flex items-center justify-center font-mono font-bold tracking-widest text-slate-400">
                                    CODE: REBUZZ24
                                </div>
                                <Button className="w-full mt-6 bg-slate-900 hover:bg-slate-800 text-white rounded-lg">
                                    Claim Offer Now
                                </Button>
                            </div>
                        </CardContent>
                        <CardFooter className="flex flex-col space-y-2">
                            <Button className="w-full bg-white text-blue-600 hover:bg-blue-50">
                                <Save className="h-4 w-4 mr-2" />
                                Publish Campaign
                            </Button>
                            <Button variant="ghost" className="w-full text-blue-100 hover:text-white hover:bg-blue-700/50">
                                Save as Draft
                            </Button>
                        </CardFooter>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="text-sm">Summary Status</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center text-xs">
                                <CheckCircle2 className="h-4 w-4 text-emerald-500 mr-2" />
                                <span className="text-slate-600">Campaign details valid</span>
                            </div>
                            <div className="flex items-center text-xs">
                                <CheckCircle2 className="h-4 w-4 text-emerald-500 mr-2" />
                                <span className="text-slate-600">Targeting 142 customers</span>
                            </div>
                            <div className="flex items-center text-xs">
                                <div className="h-4 w-4 rounded-full border border-slate-300 mr-2" />
                                <span className="text-slate-400">Schedule not set</span>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>

            <div className="flex justify-end pt-8 space-x-4 border-t mt-12 pb-24">
                <Button variant="ghost" className="text-slate-500">
                    <Trash2 className="h-4 w-4 mr-2" />
                    Discard
                </Button>
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 px-8">
                    Save & Exit
                </Button>
            </div>
        </div>
    )
}
