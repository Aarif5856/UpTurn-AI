"use client"

import { motion } from "framer-motion"
import {
    Users,
    Plus,
    Search,
    Shield,
    Mail,
    MoreVertical,
    ChevronDown
} from "lucide-react"
import { DashboardShell } from "@/components/layout/Shell"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { cn } from "@/lib/utils"

export default function TeamPage() {
    return (
        <DashboardShell>
            <div className="space-y-8">
                <section className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-outfit font-bold tracking-tight text-slate-900 dark:text-white">Team Workspace</h1>
                        <p className="text-muted-foreground">Manage your team members and their access permissions.</p>
                    </div>
                    <Button className="gap-2">
                        <Plus className="w-4 h-4" />
                        Invite Member
                    </Button>
                </section>

                {/* Member Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Card className="glass">
                        <CardContent className="pt-6">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                                    <Users className="w-6 h-6 text-primary" />
                                </div>
                                <div>
                                    <h4 className="text-2xl font-outfit font-bold text-slate-900 dark:text-white">12 / 20</h4>
                                    <p className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Seats Occupied</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="glass">
                        <CardContent className="pt-6">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center">
                                    <Shield className="w-6 h-6 text-purple-500" />
                                </div>
                                <div>
                                    <h4 className="text-2xl font-outfit font-bold text-slate-900 dark:text-white">4</h4>
                                    <p className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Admins</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="bg-primary/5 border-primary/20">
                        <CardContent className="pt-6">
                            <div className="flex items-center justify-center flex-col text-center">
                                <p className="text-xs font-bold text-primary mb-2 uppercase tracking-widest">Upgrade to Unlimited</p>
                                <Button variant="link" className="text-foreground font-bold p-0 h-auto">View Enterprise Pricing</Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Team List */}
                <Card className="glass overflow-hidden">
                    <div className="p-4 border-b border-border flex items-center justify-between bg-card/50">
                        <div className="relative w-64">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <input type="text" placeholder="Search members..." className="w-full pl-10 pr-4 py-2 rounded-lg bg-background/50 border border-border text-sm focus:outline-none text-foreground" />
                        </div>
                        <Button variant="outline" size="sm" className="gap-2">
                            All Roles <ChevronDown className="w-3 h-3" />
                        </Button>
                    </div>
                    <CardContent className="p-0">
                        <div className="divide-y divide-border">
                            {[
                                { name: "Alex Rivers", email: "alex@upturn.ai", role: "Owner", status: "Active" },
                                { name: "Sarah Chen", email: "sarah.c@design.co", role: "Editor", status: "Active" },
                                { name: "Marcus Thorne", email: "m.thorne@tech.io", role: "Developer", status: "Away" },
                                { name: "Elena Volkov", email: "elena@vfx.studio", role: "Viewer", status: "Pending" },
                            ].map((member, i) => (
                                <div key={i} className="px-6 py-4 flex items-center justify-between hover:bg-white/[0.02] transition-colors">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary/20 to-accent/20 border border-white/10 flex items-center justify-center text-xs font-bold">
                                            {member.name.split(' ').map(n => n[0]).join('')}
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-slate-900 dark:text-white">{member.name}</p>
                                            <p className="text-xs text-muted-foreground">{member.email}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-12">
                                        <div className="hidden md:block">
                                            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1">Role</p>
                                            <p className="text-xs font-medium text-slate-900 dark:text-white">{member.role}</p>
                                        </div>
                                        <div className="hidden md:block">
                                            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1">Status</p>
                                            <div className="flex items-center gap-1.5">
                                                <div className={cn("w-1.5 h-1.5 rounded-full", member.status === "Active" ? "bg-emerald-500" : member.status === "Pending" ? "bg-amber-500" : "bg-muted-foreground")} />
                                                <span className="text-xs font-medium">{member.status}</span>
                                            </div>
                                        </div>
                                        <Button variant="ghost" size="icon"><MoreVertical className="w-4 h-4 opacity-40" /></Button>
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
