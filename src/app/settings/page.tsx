"use client"

import { motion } from "framer-motion"
import {
    Settings,
    User,
    Lock,
    Bell,
    Globe,
    Database,
    Cloud,
    Zap,
    Check
} from "lucide-react"
import { DashboardShell } from "@/components/layout/Shell"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { cn } from "@/lib/utils"

export default function SettingsPage() {
    return (
        <DashboardShell>
            <div className="max-w-4xl mx-auto space-y-8 pb-12">
                <section>
                    <h1 className="text-3xl font-outfit font-bold tracking-tight text-slate-900 dark:text-white">System Settings</h1>
                    <p className="text-muted-foreground">Customize your UpTurn AI environment and security preferences.</p>
                </section>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Settings Nav */}
                    <aside className="space-y-1">
                        <NavItem icon={User} label="Profile" active />
                        <NavItem icon={Lock} label="Security" />
                        <NavItem icon={Bell} label="Notifications" />
                        <NavItem icon={Globe} label="Localization" />
                        <NavItem icon={Database} label="Model Config" />
                        <NavItem icon={Cloud} label="API Access" />
                    </aside>

                    {/* Settings Content */}
                    <div className="md:col-span-3 space-y-8">
                        <Card className="glass">
                            <CardHeader>
                                <CardTitle className="text-slate-900 dark:text-white">Global Identity</CardTitle>
                                <CardDescription>How you appear across the AI network.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="flex items-center gap-6">
                                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-primary to-accent flex items-center justify-center text-4xl shadow-xl shadow-primary/20">
                                        💡
                                    </div>
                                    <div className="space-y-2">
                                        <Button variant="outline" size="sm">Change Avatar</Button>
                                        <p className="text-[10px] text-muted-foreground font-medium uppercase">JPG, PNG or SVG. Max 2MB.</p>
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <InputGroup label="Display Name" value="Alex Rivers" />
                                    <InputGroup label="Email Address" value="alex@upturn.ai" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Workspace Description</label>
                                    <textarea className="w-full h-24 p-3 rounded-lg bg-background/50 border border-border focus:outline-none focus:ring-1 focus:ring-primary/50 text-sm text-foreground" defaultValue="Leading the next wave of AI innovation in fintech and decentralized intelligence systems." />
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="glass">
                            <CardHeader>
                                <CardTitle className="text-slate-900 dark:text-white">Compute Preferences</CardTitle>
                                <CardDescription>Default resource allocation for AI generations.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-4">
                                    <ToggleItem title="High-Priority Queuing" description="Always use the fastest available rendering node." active />
                                    <ToggleItem title="Auto-Upscaling" description="Automatically upscale generated images to 4K." />
                                    <ToggleItem title="Deterministic Mode" description="Ensure identical seeds for consistent results." />
                                </div>
                                <Button className="mt-4 font-bold">Save Changes</Button>
                            </CardContent>
                        </Card>

                        <Card className="bg-rose-500/5 border-rose-500/20">
                            <CardContent className="p-6 flex items-center justify-between">
                                <div>
                                    <h4 className="font-bold text-rose-500">Deactivate Workspace</h4>
                                    <p className="text-xs text-muted-foreground">Permanently delete all model history and assets.</p>
                                </div>
                                <Button variant="destructive" size="sm">Terminate</Button>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </DashboardShell>
    )
}

function NavItem({ icon: Icon, label, active = false }: any) {
    return (
        <div className={cn(
            "flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all cursor-pointer",
            active ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" : "text-muted-foreground hover:bg-accent hover:text-foreground"
        )}>
            <Icon className="w-4 h-4" />
            {label}
        </div>
    )
}

function InputGroup({ label, value }: { label: string, value: string }) {
    return (
        <div className="space-y-2">
            <label className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">{label}</label>
            <input type="text" defaultValue={value} className="w-full p-2.5 rounded-lg bg-background/50 border border-border focus:outline-none focus:ring-1 focus:ring-primary/50 text-sm text-foreground" />
        </div>
    )
}

function ToggleItem({ title, description, active = false }: any) {
    return (
        <div className="flex items-center justify-between py-2">
            <div className="space-y-0.5">
                <p className="text-sm font-bold text-slate-900 dark:text-white">{title}</p>
                <p className="text-xs text-muted-foreground">{description}</p>
            </div>
            <div className={cn("w-10 h-6 rounded-full relative transition-colors cursor-pointer", active ? "bg-primary" : "bg-accent")}>
                <div className={cn("absolute top-1 w-4 h-4 rounded-full bg-white transition-all shadow-sm", active ? "right-1" : "left-1")} />
            </div>
        </div>
    )
}
