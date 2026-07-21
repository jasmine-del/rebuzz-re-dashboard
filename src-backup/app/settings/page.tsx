"use client"

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger
} from "@/components/ui/tabs"
import {
    User,
    Settings as SettingsIcon,
    Bell,
    Shield,
    Globe,
    Database,
    ArrowRight
} from "lucide-react"

export default function SettingsPage() {
    return (
        <div className="max-w-4xl mx-auto space-y-8 pt-4 animate-in fade-in duration-500">
            <div>
                <h2 className="text-3xl font-bold tracking-tight text-slate-900">Settings</h2>
                <p className="text-slate-500">Manage your Rebuzz POS system configuration and account.</p>
            </div>

            <div className="flex flex-col md:flex-row gap-8">
                <aside className="w-full md:w-48 space-y-1">
                    <Button variant="ghost" className="w-full justify-start text-blue-600 bg-blue-50 font-semibold h-10">
                        <User className="h-4 w-4 mr-2" />
                        Profile
                    </Button>
                    <Button variant="ghost" className="w-full justify-start text-slate-600 hover:text-slate-900 h-10">
                        <Bell className="h-4 w-4 mr-2" />
                        Notifications
                    </Button>
                    <Button variant="ghost" className="w-full justify-start text-slate-600 hover:text-slate-900 h-10">
                        <Globe className="h-4 w-4 mr-2" />
                        Localization
                    </Button>
                    <Button variant="ghost" className="w-full justify-start text-slate-600 hover:text-slate-900 h-10">
                        <Shield className="h-4 w-4 mr-2" />
                        Security
                    </Button>
                    <Button variant="ghost" className="w-full justify-start text-slate-600 hover:text-slate-900 h-10">
                        <Database className="h-4 w-4 mr-2" />
                        Business Info
                    </Button>
                </aside>

                <div className="flex-1 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Business Profile</CardTitle>
                            <CardDescription>Update your public store information and contact details.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="store-name">Store Name</Label>
                                    <Input id="store-name" defaultValue="Rebuzz Coffee & Bakery" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="store-id">Store ID</Label>
                                    <Input id="store-id" defaultValue="RBZ-10294" disabled className="bg-slate-50" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="email">Public Email</Label>
                                <Input id="email" defaultValue="hello@rebuzz.coffee" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="website">Website</Label>
                                <Input id="website" defaultValue="https://rebuzz.coffee" />
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>System Preferences</CardTitle>
                            <CardDescription>Configure how the POS handles orders and data.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4 text-sm">
                            <div className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer group">
                                <div>
                                    <div className="font-semibold text-slate-900">Automatic Tax Calculation</div>
                                    <div className="text-slate-500">Enable location-based tax application on all orders.</div>
                                </div>
                                <div className="h-6 w-11 bg-blue-600 rounded-full flex items-center px-1">
                                    <div className="h-4 w-4 bg-white rounded-full ml-auto shadow-sm" />
                                </div>
                            </div>
                            <div className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer group border-t">
                                <div>
                                    <div className="font-semibold text-slate-900">Predictive Stock Management</div>
                                    <div className="text-slate-500">Allow system to suggest restocks based on seasonality.</div>
                                </div>
                                <div className="h-6 w-11 bg-slate-200 rounded-full flex items-center px-1">
                                    <div className="h-4 w-4 bg-white rounded-full shadow-sm" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="flex justify-end space-x-4">
                        <Button variant="outline">Cancel Changes</Button>
                        <Button className="bg-blue-600 hover:bg-blue-700 font-semibold px-8">Save Profile</Button>
                    </div>
                </div>
            </div>
        </div>
    )
}
