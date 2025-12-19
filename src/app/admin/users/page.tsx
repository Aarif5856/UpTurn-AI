"use client"

import { motion } from "framer-motion"
import { AdminShell } from "@/components/layout/AdminShell"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import {
    Users,
    Search,
    Filter,
    MoreHorizontal,
    Mail,
    Calendar,
    CheckCircle2,
    XCircle,
    UserPlus,
    Download
} from "lucide-react"
import { Button } from "@/components/ui/button"

const users = [
    { id: 1, name: "Alexander Wright", email: "alex@nexus.ai", status: "Active", role: "Owner", Joined: "Jan 12, 2025", tenant: "Nexus AI Lab" },
    { id: 2, name: "Sarah Jenkins", email: "sarah@velocity.studio", status: "Active", role: "Owner", Joined: "Feb 05, 2025", tenant: "Velocity Creative" },
    { id: 3, name: "Michael Cheng", email: "m.cheng@quantum.bot", status: "Active", role: "Contributor", Joined: "Mar 22, 2025", tenant: "Quantum Bot" },
    { id: 4, name: "Emma Thompson", email: "emma.t@simple.co", status: "Suspended", role: "Owner", Joined: "Apr 10, 2025", tenant: "Simple Logic" },
    { id: 5, name: "David Kim", email: "d.kim@hyperdrive.io", status: "Active", role: "Contributor", Joined: "May 18, 2025", tenant: "Hyperdrive IO" },
    { id: 6, name: "Sophia Martinez", email: "sophia@aurora.app", status: "Active", role: "Owner", Joined: "Jun 02, 2025", tenant: "Aurora App" },
]

export default function UserRegistry() {
    return (
        <AdminShell>
            <div className="space-y-8">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <h1 className="text-4xl font-outfit font-bold text-slate-900 dark:text-white mb-2">User Registry</h1>
                        <p className="text-muted-foreground text-lg max-w-2xl font-medium">
                            Manage all platform users and cross-tenant identities.
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        <Button className="gap-2 bg-primary hover:scale-105 transition-transform">
                            <UserPlus className="w-4 h-4" /> Add User
                        </Button>
                        <Button variant="outline" className="gap-2 glass border-white/10 hover:bg-white/5">
                            <Download className="w-4 h-4" /> Export
                        </Button>
                    </div>
                </div>

                {/* Filters Row */}
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="relative flex-1 group">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                        <input
                            type="text"
                            placeholder="Search names, emails, or tenants..."
                            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-background/50 border border-white/10 focus:border-primary/50 focus:outline-none transition-all placeholder:text-muted-foreground/30 font-medium text-foreground"
                        />
                    </div>
                    <div className="flex gap-4">
                        <Button variant="outline" className="gap-2 glass border-white/10 py-2.5 h-auto">
                            <Filter className="w-4 h-4" /> Filters
                        </Button>
                        <Button variant="outline" className="gap-2 glass border-white/10 py-2.5 h-auto">
                            Role: All
                        </Button>
                    </div>
                </div>

                {/* Users Table */}
                <Card className="glass border-white/10 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-white/[0.02] border-b border-white/5">
                                    <th className="p-4 text-xs font-bold uppercase tracking-widest text-muted-foreground">User</th>
                                    <th className="p-4 text-xs font-bold uppercase tracking-widest text-muted-foreground">Tenant</th>
                                    <th className="p-4 text-xs font-bold uppercase tracking-widest text-muted-foreground">Status</th>
                                    <th className="p-4 text-xs font-bold uppercase tracking-widest text-muted-foreground">Role</th>
                                    <th className="p-4 text-xs font-bold uppercase tracking-widest text-muted-foreground">Joined</th>
                                    <th className="p-4 text-xs font-bold uppercase tracking-widest text-muted-foreground"></th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map((user) => (
                                    <tr key={user.id} className="border-b border-white/5 hover:bg-white/[0.01] transition-colors group">
                                        <td className="p-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-primary/20 to-accent/20 border border-white/10 flex items-center justify-center font-bold text-slate-900 dark:text-white text-xs">
                                                    {user.name.split(' ').map(n => n[0]).join('')}
                                                </div>
                                                <div>
                                                    <div className="font-bold text-slate-900 dark:text-white text-sm group-hover:text-primary transition-colors">{user.name}</div>
                                                    <div className="text-xs text-muted-foreground">{user.email}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <div className="text-sm text-slate-900 dark:text-white font-medium">{user.tenant}</div>
                                        </td>
                                        <td className="p-4">
                                            <div className={cn(
                                                "inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                                                user.status === "Active" ? "bg-emerald-500/10 text-emerald-500" : "bg-red-500/10 text-red-500"
                                            )}>
                                                {user.status === "Active" ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                                                {user.status}
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <span className="text-sm text-muted-foreground">{user.role}</span>
                                        </td>
                                        <td className="p-4">
                                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                                <Calendar className="w-3.5 h-3.5" />
                                                {user.Joined}
                                            </div>
                                        </td>
                                        <td className="p-4 text-right">
                                            <Button variant="ghost" size="icon" className="hover:bg-white/5 text-muted-foreground hover:text-white">
                                                <MoreHorizontal className="w-4 h-4" />
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Card>

                {/* Pagination */}
                <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground">Showing 1 to 6 of 2,481 users</p>
                    <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="glass border-white/10 disabled:opacity-30" disabled>Previous</Button>
                        <Button variant="outline" size="sm" className="glass border-white/10">Next</Button>
                    </div>
                </div>
            </div>
        </AdminShell>
    )
}
