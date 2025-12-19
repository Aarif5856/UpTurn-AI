"use client"

import * as React from "react"

import { motion } from "framer-motion"
import {
    File,
    Folder,
    Search,
    Grid,
    List,
    MoreHorizontal,
    Cloud,
    HardDrive,
    Download,
    Share2,
    Trash2,
    Filter
} from "lucide-react"
import { DashboardShell } from "@/components/layout/Shell"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import Link from "next/link"
import { Zap } from "lucide-react"

export default function FileExplorerPage() {
    const [files, setFiles] = React.useState<any[]>([]) // Start with empty state for audit
    return (
        <DashboardShell>
            <div className="space-y-8 flex flex-col h-[calc(100vh-12rem)]">
                <section className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-outfit font-bold tracking-tight">Intelligence Vault</h1>
                        <p className="text-muted-foreground">Manage and organize all your AI-generated assets in one secure location.</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <Button variant="outline" size="icon"><Grid className="w-4 h-4" /></Button>
                        <Button variant="outline" size="icon" className="bg-accent"><List className="w-4 h-4" /></Button>
                        <Button className="gap-2">
                            <Download className="w-4 h-4" />
                            Archive Project
                        </Button>
                    </div>
                </section>

                <div className="flex gap-8 flex-1 overflow-hidden">
                    {/* Sidebar Navigation */}
                    <aside className="w-64 space-y-6 hidden lg:block">
                        <div className="space-y-1">
                            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest px-4 mb-2">Storage</p>
                            <div className="bg-primary/10 text-primary px-4 py-2.5 rounded-xl flex items-center gap-3 text-sm font-medium">
                                <Cloud className="w-4 h-4" />
                                Cloud Drive
                            </div>
                            <div className="text-muted-foreground px-4 py-2.5 rounded-xl flex items-center gap-3 text-sm font-medium hover:bg-accent transition-all cursor-pointer">
                                <HardDrive className="w-4 h-4" />
                                Local Backup
                            </div>
                        </div>

                        <div className="px-4 py-6 border-t border-border mt-auto">
                            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-3">Usage Status</p>
                            <div className="h-2 w-full bg-accent rounded-full mb-2 overflow-hidden">
                                <div className="h-full bg-primary w-[45%]" />
                            </div>
                            <p className="text-[10px] text-muted-foreground">1.2 GB of 25 GB used</p>
                            <Button size="sm" variant="link" className="px-0 text-primary font-bold h-auto mt-2">Manage Storage</Button>
                        </div>
                    </aside>

                    {/* Explorer Area */}
                    <div className="flex-1 glass rounded-2xl overflow-hidden border-white/5 flex flex-col">
                        <div className="p-4 border-b border-border flex items-center justify-between bg-card/30">
                            <div className="flex items-center gap-4 text-sm font-medium text-muted-foreground">
                                <span className="hover:text-foreground cursor-pointer transition-colors">Root</span>
                                <span className="opacity-30">/</span>
                                <span className="hover:text-foreground cursor-pointer transition-colors">Generations</span>
                                <span className="opacity-30">/</span>
                                <span className="text-foreground">Dec 2025</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                                    <input type="text" placeholder="Filter files..." className="pl-9 pr-4 py-1.5 rounded-lg bg-background/50 border border-border text-xs focus:outline-none" />
                                </div>
                                <Button variant="outline" size="sm" className="h-8 gap-2 border-white/5"><Filter className="w-3.5 h-3.5" /> Filter</Button>
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto p-4 space-y-1 custom-scrollbar">
                            {files.length > 0 ? (
                                files.map((file, i) => (
                                    <div key={i} className="flex items-center justify-between p-3 rounded-xl hover:bg-white/[0.03] transition-all group">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-lg bg-card border border-border flex items-center justify-center group-hover:border-primary/50 transition-colors">
                                                {file.type === "Image" ? <File className="w-5 h-5 text-emerald-500" /> : <Folder className="w-5 h-5 text-primary" />}
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium">{file.name}</p>
                                                <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">{file.type} &bull; {file.size}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-8">
                                            <span className="text-xs text-muted-foreground hidden md:block">{file.date}</span>
                                            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <Button size="icon" variant="ghost" className="w-8 h-8"><Download className="w-4 h-4" /></Button>
                                                <Button size="icon" variant="ghost" className="w-8 h-8"><Share2 className="w-4 h-4" /></Button>
                                                <Button size="icon" variant="ghost" className="w-8 h-8 text-rose-500"><Trash2 className="w-4 h-4" /></Button>
                                            </div>
                                            <Button variant="ghost" size="icon" className="w-8 h-8"><MoreHorizontal className="w-4 h-4" /></Button>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <EmptyVaultState />
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </DashboardShell>
    )
}

function EmptyVaultState() {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center p-8">
            <div className="w-20 h-20 rounded-full bg-primary/5 flex items-center justify-center mb-6 relative">
                <Cloud className="w-10 h-10 text-primary opacity-20" />
                <div className="absolute inset-0 bg-primary/20 blur-2xl -z-10 rounded-full" />
            </div>
            <h3 className="text-xl font-outfit font-bold mb-2">Vault is Empty</h3>
            <p className="text-sm text-muted-foreground max-w-[280px] mb-8">
                You haven't generated any intelligence assets yet. Start your journey with our AI suite.
            </p>
            <div className="flex flex-col gap-3 w-full max-w-[240px]">
                <Link href="/ai/image" className="w-full">
                    <Button className="w-full gap-2">
                        <Zap className="w-4 h-4" />
                        Generate AI Image
                    </Button>
                </Link>
                <Link href="/ai/chat" className="w-full">
                    <Button variant="outline" className="w-full border-white/5 hover:bg-white/5">
                        Start AI Chat
                    </Button>
                </Link>
            </div>
        </div>
    )
}
