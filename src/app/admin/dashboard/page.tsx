"use client"

import { motion } from "framer-motion"
import { AdminShell } from "@/components/layout/AdminShell"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
    Users,
    TrendingUp,
    CreditCard,
    Activity,
    Globe,
    Zap,
    ArrowUpRight,
    ArrowDownRight,
    Server,
    Shield
} from "lucide-react"
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
    Cell
} from "recharts"

const revenueData = [
    { name: "Jan", revenue: 45000, users: 1200 },
    { name: "Feb", revenue: 52000, users: 1450 },
    { name: "Mar", revenue: 48000, users: 1600 },
    { name: "Apr", revenue: 61000, users: 1900 },
    { name: "May", revenue: 58000, users: 2100 },
    { name: "Jun", revenue: 72000, users: 2500 },
    { name: "Jul", revenue: 85000, users: 3100 },
]

const planDistribution = [
    { name: "Starter", value: 45, color: "#6366f1" },
    { name: "Pro", value: 35, color: "#a855f7" },
    { name: "Enterprise", value: 20, color: "#ec4899" },
]

const stats = [
    { name: "Total Revenue", value: "$412,840", change: "+14.2%", icon: CreditCard, color: "text-emerald-500", trend: "up" },
    { name: "Active Tenants", value: "2,481", change: "+8.4%", icon: Globe, color: "text-primary", trend: "up" },
    { name: "Total Users", value: "84,120", change: "+21.1%", icon: Users, color: "text-accent", trend: "up" },
    { name: "System Load", value: "32%", change: "-4.2%", icon: Server, color: "text-amber-500", trend: "down" },
]

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
}

const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
}

export default function AdminDashboard() {
    return (
        <AdminShell>
            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="space-y-8"
            >
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-outfit font-bold text-slate-900 dark:text-white mb-2">Platform Overview</h1>
                        <p className="text-muted-foreground text-lg max-w-2xl font-medium">
                            Real-time monitoring of your multi-tenant ecosystem. Scalability and security at a glance.
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        <button className="px-4 py-2 rounded-xl glass border border-white/10 text-sm font-bold hover:bg-white/5 transition-colors">
                            Export Report
                        </button>
                        <button className="px-4 py-2 rounded-xl bg-primary text-white text-sm font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-transform">
                            System Check
                        </button>
                    </div>
                </div>

                {/* Main Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((stat) => (
                        <motion.div key={stat.name} variants={item}>
                            <Card className="glass border-white/10 hover:border-primary/40 transition-all group hover:float-indigo relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-16 h-16 bg-primary/5 blur-2xl group-hover:bg-primary/20 transition-all" />
                                <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                                    <CardTitle className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
                                        {stat.name}
                                    </CardTitle>
                                    <div className={stat.color}>
                                        <stat.icon className="w-5 h-5" />
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <div className="text-3xl font-bold text-slate-900 dark:text-white mb-1">{stat.value}</div>
                                    <div className="flex items-center gap-1">
                                        {stat.trend === "up" ? (
                                            <ArrowUpRight className="w-4 h-4 text-emerald-500" />
                                        ) : (
                                            <ArrowDownRight className="w-4 h-4 text-emerald-500" />
                                        )}
                                        <span className="text-sm font-bold text-emerald-500">{stat.change}</span>
                                        <span className="text-xs text-muted-foreground/60 ml-1">vs last month</span>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                {/* Charts Section */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Revenue Velocity (Area Chart) */}
                    <motion.div variants={item} className="lg:col-span-2">
                        <Card className="glass border-white/10 h-full relative overflow-hidden">
                            <div className="absolute inset-0 bg-grid-white/[0.02] [mask-image:radial-gradient(white,transparent_85%)] ring-1 ring-white/5" />
                            <CardHeader className="relative z-10">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <CardTitle className="text-xl font-outfit text-slate-900 dark:text-white">Platform Revenue Growth</CardTitle>
                                        <CardDescription>Consolidated earnings across all subscription tiers.</CardDescription>
                                    </div>
                                    <div className="p-2 rounded-lg glass border border-white/10">
                                        <TrendingUp className="w-5 h-5 text-primary" />
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="h-[350px] relative z-10 pr-6 pt-4">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={revenueData}>
                                        <defs>
                                            <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                                                <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                                        <XAxis
                                            dataKey="name"
                                            axisLine={false}
                                            tickLine={false}
                                            tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 12 }}
                                            dy={10}
                                        />
                                        <YAxis
                                            axisLine={false}
                                            tickLine={false}
                                            tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 12 }}
                                            tickFormatter={(value) => `$${value / 1000}k`}
                                        />
                                        <Tooltip
                                            contentStyle={{
                                                backgroundColor: '#0a0f25',
                                                borderColor: 'rgba(255,255,255,0.1)',
                                                borderRadius: '12px',
                                                boxShadow: '0 20px 50px rgba(0,0,0,0.5)'
                                            }}
                                            itemStyle={{ color: '#fff', fontWeight: 'bold' }}
                                        />
                                        <Area
                                            type="monotone"
                                            dataKey="revenue"
                                            stroke="#6366f1"
                                            strokeWidth={3}
                                            fillOpacity={1}
                                            fill="url(#colorRevenue)"
                                            animationDuration={1500}
                                        />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </CardContent>
                        </Card>
                    </motion.div>

                    {/* Subscription Distribution (Bar Chart) */}
                    <motion.div variants={item}>
                        <Card className="glass border-white/10 h-full relative overflow-hidden">
                            <CardHeader>
                                <CardTitle className="text-xl font-outfit text-slate-900 dark:text-white">Tier Breakdown</CardTitle>
                                <CardDescription>Percentage share of active plans.</CardDescription>
                            </CardHeader>
                            <CardContent className="h-[350px] pt-8">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={planDistribution} layout="vertical">
                                        <XAxis type="number" hide />
                                        <YAxis
                                            dataKey="name"
                                            type="category"
                                            axisLine={false}
                                            tickLine={false}
                                            tick={{ fill: 'var(--foreground)', fontWeight: '500', fontSize: 13 }}
                                            width={80}
                                        />
                                        <Tooltip cursor={{ fill: 'transparent' }} />
                                        <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={25}>
                                            {planDistribution.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.color} />
                                            ))}
                                        </Bar>
                                    </BarChart>
                                </ResponsiveContainer>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>

                {/* Recent Activity Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pb-10">
                    <motion.div variants={item}>
                        <Card className="glass border-white/10 overflow-hidden">
                            <CardHeader className="border-b border-white/5 bg-white/[0.02]">
                                <div className="flex items-center justify-between">
                                    <CardTitle className="text-lg font-outfit text-slate-900 dark:text-white">Active Tenants</CardTitle>
                                    <ArrowUpRight className="w-5 h-5 text-muted-foreground" />
                                </div>
                            </CardHeader>
                            <CardContent className="p-0">
                                {[
                                    { name: "Nexus AI Lab", domain: "nexus.ai", plan: "Enterprise", status: "Active" },
                                    { name: "Velocity Creative", domain: "velocity.studio", plan: "Pro", status: "Active" },
                                    { name: "Quantum Bot", domain: "quantum.bot", plan: "Pro", status: "Active" },
                                    { name: "Simple Logic", domain: "simple.co", plan: "Starter", status: "Warning" },
                                ].map((tenant, i) => (
                                    <div key={i} className="flex items-center justify-between p-4 border-b border-white/5 hover:bg-white/[0.02] transition-colors group">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center font-bold text-white group-hover:bg-primary/20 transition-colors">
                                                {tenant.name[0]}
                                            </div>
                                            <div>
                                                <div className="font-bold text-slate-900 dark:text-white">{tenant.name}</div>
                                                <div className="text-xs text-muted-foreground font-medium">{tenant.domain}</div>
                                            </div>
                                        </div>
                                        <div className="flex flex-col items-end">
                                            <div className={cn(
                                                "px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider mb-1",
                                                tenant.plan === "Enterprise" ? "bg-primary/20 text-primary" : "bg-white/10 text-muted-foreground"
                                            )}>{tenant.plan}</div>
                                            <div className="flex items-center gap-1.5">
                                                <div className={cn("w-1.5 h-1.5 rounded-full", tenant.status === "Active" ? "bg-emerald-500" : "bg-amber-500")} />
                                                <span className="text-[11px] text-muted-foreground font-medium">{tenant.status}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </CardContent>
                            <div className="p-4 bg-white/[0.02] border-t border-white/5 text-center">
                                <Button variant="ghost" size="sm" className="text-muted-foreground font-bold hover:text-white uppercase tracking-widest text-[10px]">View All Tenants</Button>
                            </div>
                        </Card>
                    </motion.div>

                    {/* System Notifications */}
                    <motion.div variants={item}>
                        <Card className="glass border-white/10 overflow-hidden">
                            <CardHeader className="border-b border-white/5 bg-white/[0.02]">
                                <div className="flex items-center justify-between">
                                    <CardTitle className="text-lg font-outfit text-slate-900 dark:text-white">System Security</CardTitle>
                                    <Shield className="w-5 h-5 text-muted-foreground" />
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-4 p-6">
                                {[
                                    { title: "Wildcard SSL Renewed", time: "2m ago", desc: "Wildcard domain SSL certificates have been auto-renewed.", type: "success" },
                                    { title: "Concurrent Access Spike", time: "45m ago", desc: "Traffic from Asia region increased by 400% in 5 minutes.", type: "warning" },
                                    { title: "Database Migration", time: "2h ago", desc: "Core database schema updated to v2.4.1 across 48 tenants.", type: "info" },
                                ].map((alert, i) => (
                                    <div key={i} className="flex gap-4 p-4 rounded-xl glass-sm border border-white/5 hover:border-white/10 transition-colors">
                                        <div className={cn(
                                            "w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-lg",
                                            alert.type === "success" && "bg-emerald-500/20 text-emerald-500",
                                            alert.type === "warning" && "bg-amber-500/20 text-amber-500",
                                            alert.type === "info" && "bg-primary/20 text-primary",
                                        )}>
                                            <Activity className="w-5 h-5" />
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex items-center justify-between mb-1">
                                                <h4 className="font-bold text-slate-900 dark:text-white text-sm">{alert.title}</h4>
                                                <span className="text-[10px] uppercase font-bold text-muted-foreground/60 tracking-widest">{alert.time}</span>
                                            </div>
                                            <p className="text-xs text-muted-foreground leading-relaxed">{alert.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>
            </motion.div>
        </AdminShell>
    )
}
