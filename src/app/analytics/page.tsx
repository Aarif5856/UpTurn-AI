"use client"

import * as React from "react"
import { motion } from "framer-motion"
import {
    BarChart3,
    TrendingUp,
    Zap,
    Target,
    Activity,
    Globe,
    ArrowUpRight,
    Download,
    Calendar,
    Search
} from "lucide-react"
import { DashboardShell } from "@/components/layout/Shell"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import Link from "next/link"

import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip as RechartsTooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
    Cell
} from "recharts"

const usageData = [
    { name: "00:00", value: 120 },
    { name: "04:00", value: 80 },
    { name: "08:00", value: 450 },
    { name: "12:00", value: 890 },
    { name: "16:00", value: 720 },
    { name: "20:00", value: 400 },
    { name: "23:59", value: 200 },
]

const regionalData = [
    { name: "North America", value: 45 },
    { name: "Europe", value: 30 },
    { name: "Asia-Pacific", value: 15 },
    { name: "Others", value: 10 },
]

export default function AnalyticsPage() {
    const [hasData, setHasData] = React.useState(true) // Enable data for audit
    return (
        <DashboardShell>
            <div className="space-y-8">
                <section className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-outfit font-bold tracking-tight text-slate-900 dark:text-white mb-1">Intelligence Analytics</h1>
                        <p className="text-muted-foreground font-medium">Deep-dive into your model performance and generation metrics.</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <Button variant="outline" className="gap-2 glass border-white/10 hover:bg-white/5">
                            <Calendar className="w-4 h-4" />
                            Last 30 Days
                        </Button>
                        <Button className="gap-2 shimmer shadow-lg shadow-primary/20">
                            <Download className="w-4 h-4" />
                            Export Report
                        </Button>
                    </div>
                </section>

                {/* Top Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <MetricCard title="Inference Volume" value="1.2M" sub="Total requests" change="+14%" trend="up" icon={Activity} />
                    <MetricCard title="Avg. Latency" value="124ms" sub="Global average" change="-8%" trend="down" icon={Zap} color="emerald" />
                    <MetricCard title="Success Rate" value="99.98%" sub="Model stability" change="+0.02%" trend="up" icon={Target} color="purple" />
                </div>

                {/* Charts Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <Card className="glass h-[400px] flex flex-col border-primary/20 relative overflow-hidden">
                        <div className="absolute inset-0 bg-grid-white/[0.02] [mask-image:radial-gradient(white,transparent_85%)]" />
                        <CardHeader className="pb-2 relative z-10">
                            <CardTitle className="text-slate-900 dark:text-white">Usage Velocity</CardTitle>
                            <CardDescription className="text-muted-foreground/60">Real-time inference peaks across 24h.</CardDescription>
                        </CardHeader>
                        <CardContent className="flex-1 p-6 relative z-10">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={usageData}>
                                    <defs>
                                        <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                                    <XAxis
                                        dataKey="name"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: 'var(--muted-foreground)', fontSize: 10 }}
                                    />
                                    <YAxis
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: 'var(--muted-foreground)', fontSize: 10 }}
                                    />
                                    <RechartsTooltip
                                        contentStyle={{ backgroundColor: '#0a0f25', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }}
                                    />
                                    <Area type="monotone" dataKey="value" stroke="#6366f1" fillOpacity={1} fill="url(#colorUsage)" strokeWidth={3} />
                                </AreaChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>

                    <Card className="glass h-[400px] flex flex-col border-purple-500/20 relative overflow-hidden">
                        <div className="absolute inset-0 bg-grid-white/[0.02] [mask-image:radial-gradient(white,transparent_85%)]" />
                        <CardHeader className="pb-2 relative z-10">
                            <CardTitle className="text-slate-900 dark:text-white">Global Distribution</CardTitle>
                            <CardDescription className="text-muted-foreground/60">Load share by primary server regions.</CardDescription>
                        </CardHeader>
                        <CardContent className="flex-1 p-6 relative z-10">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={regionalData} layout="vertical">
                                    <XAxis type="number" hide />
                                    <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fill: 'var(--foreground)', fontSize: 12 }} width={120} />
                                    <RechartsTooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} />
                                    <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={20}>
                                        {regionalData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={index === 0 ? "#a855f7" : "#6366f1"} opacity={1 - index * 0.2} />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                </div>

                {/* Detailed Logs Table (Scaffold) */}
                <Card className="glass">
                    <CardHeader>
                        <CardTitle>Real-time Inference Logs</CardTitle>
                        <CardDescription>Detailed record of recent model outputs.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {hasData ? (
                            <div className="space-y-4">
                                {[1, 2, 3, 4, 5].map((i) => (
                                    <div key={i} className="flex items-center justify-between py-3 border-b border-border last:border-0 hover:bg-white/[0.02] transition-all px-2 rounded-lg">
                                        <div className="flex items-center gap-4">
                                            <span className="text-[10px] font-mono text-muted-foreground">#7B8{i}9A</span>
                                            <div className="flex flex-col">
                                                <span className="text-sm font-medium">Text-to-Video Synthesis</span>
                                                <span className="text-[10px] text-muted-foreground uppercase">Model: Vortex V3 &bull; Ref: {i * 10}ms</span>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <div className="px-2 py-0.5 rounded-full bg-primary/10 text-[10px] font-bold text-primary uppercase border border-primary/20">Success</div>
                                            <span className="text-xs font-mono text-muted-foreground">0{i}:4{i} PM</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="py-20 flex flex-col items-center text-center">
                                <Activity className="w-12 h-12 text-muted-foreground opacity-20 mb-4" />
                                <h3 className="text-lg font-bold mb-1">No Activity Detected</h3>
                                <p className="text-sm text-muted-foreground max-w-xs mb-6">
                                    Start generating AI assets to see real-time inference analytics and performance logs.
                                </p>
                                <Link href="/ai/image">
                                    <Button size="sm" className="gap-2">
                                        <Zap className="w-4 h-4" />
                                        Launch First Generator
                                    </Button>
                                </Link>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </DashboardShell>
    )
}

function MetricCard({ title, value, sub, change, trend, icon: Icon, color = "primary" }: any) {
    const colorMap: any = {
        primary: "text-primary bg-primary/10 border-primary/20",
        emerald: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
        purple: "text-purple-500 bg-purple-500/10 border-purple-500/20",
    }

    return (
        <Card className="hover:border-white/20 transition-all group overflow-hidden relative">
            <CardContent className="p-6 relative z-10">
                <div className="flex items-center justify-between mb-4">
                    <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center border", colorMap[color])}>
                        <Icon className="w-5 h-5" />
                    </div>
                    <div className={cn(
                        "flex items-center gap-1 text-xs font-bold",
                        trend === "up" ? "text-emerald-500" : "text-rose-500"
                    )}>
                        {change} <ArrowUpRight className={cn("w-3 h-3", trend === "down" && "rotate-90")} />
                    </div>
                </div>
                <div className="space-y-1">
                    <h4 className="text-sm font-medium text-muted-foreground">{title}</h4>
                    <div className="text-3xl font-bold font-outfit text-slate-900 dark:text-white">{value}</div>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">{sub}</p>
                </div>
            </CardContent>
            {/* Subtle Background Icon */}
            <Icon className="absolute -bottom-6 -right-6 w-32 h-32 opacity-[0.03] -rotate-12 transition-transform group-hover:rotate-0" />
        </Card>
    )
}
