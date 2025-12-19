"use client"

import { motion } from "framer-motion"
import { AdminShell } from "@/components/layout/AdminShell"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import {
    CreditCard,
    Zap,
    Star,
    Crown,
    Users,
    Check,
    Plus,
    BarChart,
    Settings,
    MoreVertical
} from "lucide-react"
import { Button } from "@/components/ui/button"

const plans = [
    {
        name: "Starter",
        price: "29",
        tenants: "1,124",
        revenue: "$32,596",
        growth: "+5.2%",
        icon: Zap,
        color: "text-blue-400",
        features: ["Up to 5 users", "Basic AI Image Gen", "1,000 Credits/mo", "Email Support"]
    },
    {
        name: "Pro",
        price: "99",
        tenants: "867",
        revenue: "$85,833",
        growth: "+12.8%",
        icon: Star,
        color: "text-primary",
        features: ["Up to 25 users", "Advanced AI Suite", "10,000 Credits/mo", "Priority Support", "Custom Domains"]
    },
    {
        name: "Enterprise",
        price: "499+",
        tenants: "490",
        revenue: "$244,510",
        growth: "+24.1%",
        icon: Crown,
        color: "text-accent",
        features: ["Unlimited users", "Full White-label", "SLA Guarantee", "24/7 Dedicated Rep", "Custom AI Models"]
    }
]

export default function PlansManagement() {
    return (
        <AdminShell>
            <div className="space-y-10">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <h1 className="text-4xl font-outfit font-bold text-slate-900 dark:text-white mb-2">Subscription Architecture</h1>
                        <p className="text-muted-foreground text-lg max-w-2xl font-medium">
                            Configure billing tiers, credit limits, and platform-wide monetization.
                        </p>
                    </div>
                    <Button className="gap-2 bg-primary shadow-xl shadow-primary/20 hover:scale-105 transition-transform">
                        <Plus className="w-5 h-5" /> New Billing Tier
                    </Button>
                </div>

                {/* Plan Performance Overview */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {plans.map((plan) => (
                        <motion.div
                            key={plan.name}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <Card className="glass border-white/10 relative overflow-hidden h-full flex flex-col group hover:border-primary/40 transition-all">
                                <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 blur-3xl -z-10 group-hover:bg-primary/20 transition-all" />
                                <CardHeader className="pb-4 border-b border-white/5 bg-white/[0.01]">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className={cn("p-2.5 rounded-xl bg-white/5 border border-white/10", plan.color)}>
                                            <plan.icon className="w-6 h-6" />
                                        </div>
                                        <Button variant="ghost" size="icon" className="text-muted-foreground">
                                            <MoreVertical className="w-4 h-4" />
                                        </Button>
                                    </div>
                                    <CardTitle className="text-2xl font-outfit text-slate-900 dark:text-white mb-1">{plan.name}</CardTitle>
                                    <div className="flex items-baseline gap-1">
                                        <span className="text-3xl font-bold text-slate-900 dark:text-white">${plan.price}</span>
                                        <span className="text-muted-foreground text-sm">/month</span>
                                    </div>
                                </CardHeader>
                                <CardContent className="pt-6 space-y-6 flex-1 flex flex-col">
                                    {/* Stats Row */}
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="p-3 rounded-xl bg-black/5 dark:bg-black/20 border border-border dark:border-white/5 flex flex-col gap-1">
                                            <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Active Tenants</span>
                                            <span className="text-lg font-bold text-slate-900 dark:text-white">{plan.tenants}</span>
                                        </div>
                                        <div className="p-3 rounded-xl bg-black/5 dark:bg-black/20 border border-border dark:border-white/5 flex flex-col gap-1">
                                            <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Revenue (MTD)</span>
                                            <div className="flex items-center gap-1.5">
                                                <span className="text-lg font-bold text-emerald-500">{plan.revenue}</span>
                                                <span className="text-[10px] font-bold text-emerald-500/80">{plan.growth}</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Features List */}
                                    <div className="flex-1">
                                        <h4 className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest mb-4">Included Features</h4>
                                        <ul className="space-y-3">
                                            {plan.features.map((feature, i) => (
                                                <li key={i} className="flex items-start gap-2.5 text-sm text-muted-foreground/80">
                                                    <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                                                    {feature}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="pt-6 space-y-3">
                                        <Button variant="outline" className="w-full glass border-white/10 hover:bg-white/5 font-bold">Configure Tier</Button>
                                        <Button variant="ghost" className="w-full text-muted-foreground text-xs hover:text-white">View Statistics</Button>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                {/* Global Billing Settings */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pb-10">
                    <Card className="glass border-white/10">
                        <CardHeader>
                            <CardTitle className="text-xl font-outfit text-slate-900 dark:text-white">Payment Gateways</CardTitle>
                            <CardDescription>Configure global payment processing providers.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {[
                                { name: "Stripe", status: "Active", method: "Credit Card, Apple Pay", icon: CreditCard },
                                { name: "PayPal", status: "Active", method: "PayPal Balance", icon: CreditCard },
                                { name: "Paddle", status: "Inactive", method: "Global Tax Compliance", icon: CreditCard },
                            ].map((gateway, i) => (
                                <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-white/[0.02] border border-white/5 group hover:border-primary/20 transition-all">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center">
                                            <gateway.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                                        </div>
                                        <div>
                                            <div className="font-bold text-slate-900 dark:text-white text-sm">{gateway.name}</div>
                                            <div className="text-xs text-muted-foreground">{gateway.method}</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className={cn(
                                            "px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider",
                                            gateway.status === "Active" ? "bg-emerald-500/10 text-emerald-500" : "bg-white/5 text-muted-foreground/30"
                                        )}>{gateway.status}</div>
                                        <Button variant="ghost" size="icon" className="text-muted-foreground"><Settings className="w-4 h-4" /></Button>
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>

                    <Card className="glass border-white/10">
                        <CardHeader>
                            <CardTitle className="text-xl font-outfit text-slate-900 dark:text-white">Global Tax & VAT</CardTitle>
                            <CardDescription>Compliance settings for international transactions.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-4 p-4 rounded-xl bg-orange-500/5 border border-orange-500/20">
                                <div className="flex items-center gap-2 text-orange-500">
                                    <Zap className="w-4 h-4" />
                                    <span className="font-bold text-xs uppercase tracking-widest">Compliance Alert</span>
                                </div>
                                <p className="text-xs text-muted-foreground leading-relaxed font-medium">
                                    New EU VAT regulations for digital services take effect from July 2025. Your current settings may need adjustment for automated reporting.
                                </p>
                            </div>
                            <Button className="w-full glass border-white/10 hover:bg-white/5 font-bold h-12">Run Compliance Audit</Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AdminShell >
    )
}
