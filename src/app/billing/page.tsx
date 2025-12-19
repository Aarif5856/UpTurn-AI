"use client"

import { motion } from "framer-motion"
import {
    CreditCard,
    Zap,
    CheckCircle2,
    ArrowRight,
    History,
    ShieldCheck,
    Globe,
    Plus
} from "lucide-react"
import { DashboardShell } from "@/components/layout/Shell"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { cn } from "@/lib/utils"

export default function BillingPage() {
    return (
        <DashboardShell>
            <div className="space-y-8 max-w-5xl mx-auto">
                <section className="text-center mb-12">
                    <h1 className="text-3xl font-outfit font-bold tracking-tight mb-2 text-slate-900 dark:text-white">Billing & Performance Plans</h1>
                    <p className="text-muted-foreground">Manage your subscription and compute resource allocation.</p>
                </section>

                {/* Current Plan Overview */}
                <Card className="glass border-primary/20 overflow-hidden relative">
                    <CardContent className="p-8 flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="space-y-4">
                            <span className="px-3 py-1 rounded-full bg-primary/20 border border-primary/20 text-[10px] font-bold text-primary uppercase tracking-widest">Active Plan</span>
                            <h2 className="text-4xl font-outfit font-bold text-slate-900 dark:text-white">Pro Enterprise <span className="text-sm font-normal text-muted-foreground italic ml-2">v2.0</span></h2>
                            <p className="text-muted-foreground max-w-md">Comprehensive access to all AI models with priority rendering queue and edge-optimization.</p>
                            <div className="flex items-center gap-6 pt-4">
                                <div>
                                    <p className="text-[10px] font-bold text-muted-foreground uppercase">Next Billing</p>
                                    <p className="text-sm font-medium text-slate-900 dark:text-white">Jan 12, 2026</p>
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold text-muted-foreground uppercase">Rate Limit</p>
                                    <p className="text-sm font-medium text-slate-900 dark:text-white">Unlimited Inference</p>
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col gap-3 w-full md:w-auto">
                            <Button className="h-12 px-8 font-bold gap-2">
                                <Plus className="w-4 h-4" />
                                Add Credits
                            </Button>
                            <Button variant="outline" className="h-12 px-8 font-bold border-white/10 hover:bg-white/5">Manage Plan</Button>
                        </div>
                    </CardContent>
                    <div className="absolute -top-12 -right-12 w-48 h-48 bg-primary/10 blur-3xl -z-10" />
                </Card>

                {/* Pricing Tiers Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <PricingCard tier="Starter" price="$0" features={["Basic AI Chat", "3 Image Generations/day", "Community Support"]} active={false} />
                    <PricingCard tier="Pro" price="$29" features={["Unlimited Chat", "Advanced Image Gen", "Video Scaffolding", "Priority Queue"]} active={true} />
                    <PricingCard tier="Enterprise" price="$149" features={["Custom Model Training", "Dedicated Rendering Unit", "SLA Guarantee", "24/7 Concierge"]} active={false} />
                </div>

                {/* Payment History */}
                <Card className="glass">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-slate-900 dark:text-white">
                            <History className="w-5 h-5 opacity-60" />
                            Transaction History
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-1">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="flex items-center justify-between py-4 border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-colors px-4 rounded-xl -mx-4 group">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-lg bg-card border border-border flex items-center justify-center group-hover:border-primary/50 transition-colors">
                                            <CreditCard className="w-5 h-5 opacity-40" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-slate-900 dark:text-white">Pro Subscription &bull; Dec 2025</p>
                                            <p className="text-[10px] text-muted-foreground font-mono">INV-9823-{i}4X</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm font-bold font-outfit text-slate-900 dark:text-white">$29.00</p>
                                        <p className="text-[10px] text-emerald-500 font-bold uppercase">Success</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </DashboardShell>
    )
}

function PricingCard({ tier, price, features, active }: any) {
    return (
        <Card className={cn(
            "relative flex flex-col transition-all hover:translate-y-[-4px]",
            active ? "border-primary shadow-xl shadow-primary/10 bg-primary/[0.02]" : "glass hover:border-white/20"
        )}>
            {active && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-[10px] font-bold py-1 px-3 rounded-full uppercase tracking-widest shadow-lg shadow-primary/50 animate-pulse-glow">
                    Recommended
                </span>
            )}
            <CardHeader>
                <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{tier}</p>
                <div className="flex items-baseline gap-1 mt-2">
                    <span className="text-4xl font-bold font-outfit text-slate-900 dark:text-white">{price}</span>
                    <span className="text-muted-foreground text-sm">/mo</span>
                </div>
            </CardHeader>
            <CardContent className="flex-1">
                <ul className="space-y-4">
                    {features.map((f: string) => (
                        <li key={f} className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                            {f}
                        </li>
                    ))}
                </ul>
            </CardContent>
            <CardFooter>
                <Button
                    variant={active ? "default" : "outline"}
                    className={cn("w-full h-11 font-bold", !active && "border-white/10 hover:bg-white/5")}
                >
                    {active ? "Active Plan" : "Upgrade Plan"}
                </Button>
            </CardFooter>
        </Card>
    )
}
