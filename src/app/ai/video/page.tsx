"use client"

import { motion } from "framer-motion"
import {
    Video,
    Play,
    Film,
    Clock,
    Monitor,
    Layers,
    ChevronRight,
    Zap,
    MoreHorizontal
} from "lucide-react"
import { DashboardShell } from "@/components/layout/Shell"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"

export default function AIVideoPage() {
    return (
        <DashboardShell>
            <div className="space-y-8">
                <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Video Control Side */}
                    <div className="lg:col-span-1 space-y-6">
                        <Card className="glass border-primary/20">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-slate-900 dark:text-white">
                                    <Film className="w-5 h-5 text-primary" />
                                    Video Director
                                </CardTitle>
                                <CardDescription>Configure your AI cinematic experience.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase text-muted-foreground tracking-widest">Base Prompt</label>
                                    <textarea
                                        className="w-full h-24 p-3 rounded-lg bg-background/50 border border-border focus:ring-1 focus:ring-primary/50 focus:outline-none text-sm resize-none text-foreground"
                                        placeholder="Enter scene description..."
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-3">
                                    <div className="p-3 rounded-xl border border-border bg-accent/20 cursor-pointer hover:border-primary/50 transition-all">
                                        <p className="text-[10px] font-bold text-muted-foreground">RESOLUTION</p>
                                        <p className="text-sm font-medium text-slate-900 dark:text-white">4K / 60fps</p>
                                    </div>
                                    <div className="p-3 rounded-xl border border-border bg-accent/20 cursor-pointer hover:border-primary/50 transition-all">
                                        <p className="text-[10px] font-bold text-muted-foreground">DURATION</p>
                                        <p className="text-sm font-medium text-slate-900 dark:text-white">15 Seconds</p>
                                    </div>
                                </div>
                                <div className="space-y-4 pt-4 border-t border-border">
                                    <p className="text-xs font-bold uppercase text-muted-foreground tracking-widest">Cinematic Style</p>
                                    <div className="flex items-center justify-between p-2 rounded-lg hover:bg-accent transition-all cursor-pointer">
                                        <h3 className="font-bold text-sm text-slate-900 dark:text-white">Vortex-7 Deep Intelligence</h3>
                                        <p className="text-[10px] text-emerald-500 font-medium tracking-wide uppercase">Active &bull; Low Latency</p>
                                    </div>
                                    {["Hyper-Realistic", "Anime", "Film Noir", "Digital Art"].map((style) => (
                                        <div key={style} className="flex items-center justify-between p-2 rounded-lg hover:bg-accent transition-all cursor-pointer">
                                            <span className="text-sm">{style}</span>
                                            <ChevronRight className="w-4 h-4 opacity-30" />
                                        </div>
                                    ))}
                                </div>
                                <Button className="w-full h-12 gap-2 mt-4 shadow-xl shadow-primary/20">
                                    <Zap className="w-4 h-4" />
                                    Render Sequence
                                </Button>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Rendering Terminal Side */}
                    <div className="lg:col-span-2 space-y-6">
                        <Card className="glass h-full overflow-hidden flex flex-col">
                            <CardHeader className="flex flex-row items-center justify-between">
                                <div>
                                    <CardTitle>Rendering Pipeline</CardTitle>
                                    <CardDescription>Live status of your cinematic generations.</CardDescription>
                                </div>
                                <div className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-bold text-emerald-500 uppercase flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                    Farm Online
                                </div>
                            </CardHeader>
                            <CardContent className="flex-1 space-y-6">
                                {/* Active Render Item */}
                                <div className="p-6 rounded-2xl bg-primary/5 border border-primary/20 relative overflow-hidden group">
                                    <div className="flex items-start justify-between relative z-10">
                                        <div className="flex gap-4">
                                            <div className="w-16 h-16 rounded-lg bg-black/40 flex items-center justify-center border border-white/5">
                                                <Monitor className="w-8 h-8 opacity-20" />
                                            </div>
                                            <div>
                                                <h4 className="font-bold">Interstellar Voyage v2.mp4</h4>
                                                <p className="text-xs text-muted-foreground">Rendering Frame 245/450 &bull; Stylizing Layers</p>
                                                <div className="mt-4 flex items-center gap-3">
                                                    <div className="h-1.5 w-64 bg-accent rounded-full overflow-hidden">
                                                        <motion.div
                                                            initial={{ width: 0 }}
                                                            animate={{ width: "54%" }}
                                                            transition={{ duration: 2, repeat: Infinity }}
                                                            className="h-full bg-primary"
                                                        />
                                                    </div>
                                                    <span className="text-xs font-bold font-mono">54%</span>
                                                </div>
                                            </div>
                                        </div>
                                        <Button variant="ghost" size="icon"><MoreHorizontal className="w-5 h-5 opacity-40" /></Button>
                                    </div>
                                    {/* Floating Particle Effect Placeholder */}
                                    <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent -z-10 group-hover:translate-x-full transition-transform duration-[3s]" />
                                </div>

                                {/* Completed Items */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {[1, 2].map((i) => (
                                        <div key={i} className="group relative rounded-xl border border-border aspect-video overflow-hidden hover:border-primary/50 transition-all cursor-pointer">
                                            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all flex items-center justify-center">
                                                <div className="w-12 h-12 rounded-full glass flex items-center justify-center group-hover:scale-110 transition-transform">
                                                    <Play className="w-5 h-5 fill-white" />
                                                </div>
                                            </div>
                                            <div className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
                                                <p className="text-xs font-bold text-white mb-1">Cyborg Genesis_Final.mp4</p>
                                                <div className="flex items-center justify-between text-[10px] text-white/60">
                                                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> 0:15</span>
                                                    <span>120 MB</span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </section>
            </div>
        </DashboardShell>
    )
}
