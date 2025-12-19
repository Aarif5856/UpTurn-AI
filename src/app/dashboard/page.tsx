"use client"

import { motion } from "framer-motion"
import {
    Zap,
    TrendingUp,
    Users,
    Cpu,
    ArrowUpRight,
    ArrowDownRight,
    Sparkles,
    Search,
    BarChart3,
    Image as ImageIcon,
    MessageSquare
} from "lucide-react"
import { DashboardShell } from "@/components/layout/Shell"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const stats = [
    { name: "Total AI Generates", value: "24,512", change: "+12.5%", trending: "up", icon: Zap },
    { name: "Active Users", value: "1,200", change: "+5.2%", trending: "up", icon: Users },
    { name: "Model Uptime", value: "99.9%", change: "Stable", trending: "neutral", icon: Cpu },
    { name: "Revenue (MRR)", value: "$45,210", change: "-2.1%", trending: "down", icon: TrendingUp },
]

import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip as RechartsTooltip,
    ResponsiveContainer
} from "recharts"

const analyticsData = [
    { name: "Mon", gen: 400 },
    { name: "Tue", gen: 300 },
    { name: "Wed", gen: 600 },
    { name: "Thu", gen: 800 },
    { name: "Fri", gen: 500 },
    { name: "Sat", gen: 900 },
    { name: "Sun", gen: 700 },
]

export default function DashboardPage() {
    return (
        <DashboardShell>
            <div className="space-y-8">
                {/* Welcome Section */}
                <motion.section
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ type: "spring", damping: 20, stiffness: 100 }}
                    className="flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                    <div>
                        <h1 className="text-3xl font-outfit font-bold tracking-tight text-slate-900 dark:text-white mb-2">System Overview</h1>
                        <p className="text-slate-500 dark:text-muted-foreground/80 font-medium">Welcome back, here&apos;s what&apos;s happening with UpTurn AI today.</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <input
                                type="text"
                                placeholder="Search analytics..."
                                className="pl-10 pr-4 py-2 rounded-full glass border border-slate-200 dark:border-white/5 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all w-64 text-sm text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-muted-foreground"
                            />
                        </div>
                        <Button className="gap-2 shimmer shadow-lg shadow-primary/30" style={{ animationDelay: '0.8s' }}>
                            <Sparkles className="w-4 h-4" />
                            New Project
                        </Button>
                    </div>
                </motion.section>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={stat.name}
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{
                                type: "spring",
                                damping: 15,
                                stiffness: 100,
                                delay: index * 0.05
                            }}
                        >
                            <Card className="glass hover:border-primary/50 transition-all group cursor-default card-shine border-border float-indigo">
                                <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                                    <CardTitle className="text-sm font-medium text-muted-foreground">{stat.name}</CardTitle>
                                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                                        <stat.icon className="w-4 h-4 text-primary" />
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold text-slate-900 dark:text-white">{stat.value}</div>
                                    <div className="flex items-center gap-1 mt-1">
                                        {stat.trending === "up" && <ArrowUpRight className="w-3 h-3 text-emerald-500" />}
                                        {stat.trending === "down" && <ArrowDownRight className="w-3 h-3 text-rose-500" />}
                                        <span className={cn(
                                            "text-xs font-medium",
                                            stat.trending === "up" ? "text-emerald-500" : stat.trending === "down" ? "text-rose-500" : "text-muted-foreground"
                                        )}>
                                            {stat.change}
                                        </span>
                                        <span className="text-[10px] text-muted-foreground"> vs last month</span>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                {/* Main Sections Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Activity Chart Placeholder */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="lg:col-span-2"
                    >
                        <Card className="glass overflow-hidden relative float-indigo h-full border-primary/20">
                            <CardHeader>
                                <CardTitle className="text-muted-gradient italic font-bold">AI Usage Velocity</CardTitle>
                                <CardDescription className="text-muted-foreground/60">Generation trends across all active models.</CardDescription>
                            </CardHeader>
                            <CardContent className="h-[300px] border-t border-border bg-muted/10 grid-pattern relative overflow-hidden pr-6 pt-6">
                                <div className="absolute inset-0 bg-grid-white/[0.02] [mask-image:radial-gradient(white,transparent_85%)]" />
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={analyticsData}>
                                        <defs>
                                            <linearGradient id="colorGen" x1="0" y1="0" x2="0" y2="1">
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
                                            dy={5}
                                        />
                                        <YAxis
                                            axisLine={false}
                                            tickLine={false}
                                            tick={{ fill: 'var(--muted-foreground)', fontSize: 10 }}
                                        />
                                        <RechartsTooltip
                                            contentStyle={{
                                                backgroundColor: '#0a0f25',
                                                borderColor: 'rgba(255,255,255,0.1)',
                                                borderRadius: '12px',
                                            }}
                                            itemStyle={{ color: '#fff' }}
                                        />
                                        <Area
                                            type="monotone"
                                            dataKey="gen"
                                            stroke="#6366f1"
                                            strokeWidth={3}
                                            fillOpacity={1}
                                            fill="url(#colorGen)"
                                            animationDuration={1500}
                                        />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </CardContent>
                            {/* Animated Glow */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-3xl -z-10" />
                        </Card>
                    </motion.div>

                    {/* Quick Actions / Recent Activity */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                    >
                        <Card className="glass h-full float-indigo">
                            <CardHeader>
                                <CardTitle className="text-lg text-slate-900 dark:text-white">Recent Generations</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-6">
                                    {[1, 2, 3, 4].map((i) => (
                                        <div key={i} className="flex items-start gap-4 group cursor-pointer hover:bg-white/5 p-2 rounded-xl transition-colors">
                                            <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                                                <ImageIcon className="w-5 h-5 opacity-60" />
                                            </div>
                                            <div className="space-y-1">
                                                <p className="text-sm font-medium text-slate-900 dark:text-white">Cyberpunk Cityscape v4</p>
                                                <p className="text-xs text-slate-500 dark:text-muted-foreground">Generated {i * 12} mins ago &bull; AI Image Gen</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <Button variant="ghost" className="w-full mt-6 text-primary hover:text-primary hover:bg-primary/5">
                                    View All Activity
                                </Button>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>

                {/* Model Status */}
                <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ type: "spring", damping: 15, stiffness: 100, delay: 0.4 }}
                    >
                        <Card className="bg-gradient-to-br from-primary/10 to-transparent border-primary/20 float-indigo">
                            <CardContent className="pt-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                                        <Cpu className="w-6 h-6 text-primary" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold">Neural Core 2.0</h4>
                                        <p className="text-xs text-primary/80">Operational &bull; 45ms Latency</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ type: "spring", damping: 15, stiffness: 100, delay: 0.5 }}
                    >
                        <Card className="bg-gradient-to-br from-purple-500/10 to-transparent border-purple-500/20 float-indigo">
                            <CardContent className="pt-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center">
                                        <Sparkles className="w-6 h-6 text-purple-500" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold">Vision Pro Model</h4>
                                        <p className="text-xs text-purple-500/80">Operational &bull; 1.2s Render</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ type: "spring", damping: 15, stiffness: 100, delay: 0.6 }}
                    >
                        <Card className="bg-gradient-to-br from-emerald-500/10 to-transparent border-emerald-500/20 float-indigo">
                            <CardContent className="pt-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center">
                                        <MessageSquare className="w-6 h-6 text-emerald-500" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold">LangStream LLM</h4>
                                        <p className="text-xs text-emerald-500/80">Operational &bull; High Availability</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                </section>
            </div>
        </DashboardShell >
    )
}
