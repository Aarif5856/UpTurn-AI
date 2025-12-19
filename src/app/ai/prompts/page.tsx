"use client"

import { motion } from "framer-motion"
import {
    Sparkles,
    Search,
    Tag,
    Heart,
    Copy,
    Plus,
    Compass,
    Zap,
    Filter
} from "lucide-react"
import { DashboardShell } from "@/components/layout/Shell"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { cn } from "@/lib/utils"

export default function PromptLibraryPage() {
    return (
        <DashboardShell>
            <div className="space-y-8">
                <section className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-outfit font-bold tracking-tight">Prompt Architecture</h1>
                        <p className="text-muted-foreground">Discover and reuse high-performance prompts for your AI models.</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <input type="text" placeholder="Search prompts..." className="w-64 pl-10 pr-4 py-2 rounded-full bg-card border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" />
                        </div>
                        <Button className="gap-2">
                            <Plus className="w-4 h-4" />
                            Craft Prompt
                        </Button>
                    </div>
                </section>

                {/* Categories */}
                <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide">
                    {["All Architecture", "Image Synthesis", "LLM Strategy", "Cinematic Motion", "Code Gen", "Audio Forge"].map((cat, i) => (
                        <button key={i} className={cn(
                            "px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap border transition-all",
                            i === 0 ? "bg-primary text-primary-foreground border-primary" : "bg-card text-muted-foreground border-border hover:border-primary/50"
                        )}>
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Prompt Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[
                        { title: "Hyper-Realistic Cyberpunk", tag: "Image", uses: "1.2k" },
                        { title: "Fintech Growth Strategy", tag: "Text", uses: "842" },
                        { title: "Quantum Physics ELI5", tag: "Text", uses: "2.1k" },
                        { title: "Cinematic Drone Sweep", tag: "Video", uses: "415" },
                        { title: "Minimalist SaaS Logo", tag: "Image", uses: "3.4k" },
                        { title: "Zero-Knowledge Proofs", tag: "Code", uses: "128" },
                    ].map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.05 }}
                        >
                            <Card className="glass group hover:border-primary/50 transition-all cursor-default overflow-hidden">
                                <CardHeader className="p-5 pb-2">
                                    <div className="flex items-center justify-between mb-3 text-[10px] uppercase font-bold tracking-widest text-muted-foreground">
                                        <span className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-accent border border-border">
                                            <Tag className="w-3 h-3" />
                                            {item.tag}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <Heart className="w-3 h-3 text-rose-500" />
                                            {item.uses}
                                        </span>
                                    </div>
                                    <CardTitle className="text-lg leading-tight group-hover:text-primary transition-colors">{item.title}</CardTitle>
                                </CardHeader>
                                <CardContent className="p-5 pt-0">
                                    <p className="text-xs text-muted-foreground line-clamp-2 italic mb-6">
                                        &quot;A hyper-realistic masterpiece featuring architectural contrast and volumetric lighting in a dense urban environment...&quot;
                                    </p>
                                    <div className="flex items-center gap-2">
                                        <Button variant="outline" size="sm" className="w-full text-[10px] font-bold h-8 gap-1.5 border-white/5 bg-white/[0.02] hover:bg-white/[0.05]">
                                            <Copy className="w-3 h-3" /> COPY ARCHITECTURE
                                        </Button>
                                        <Button size="icon" variant="outline" className="w-8 h-8 shrink-0 border-white/5 bg-white/[0.02] hover:bg-white/[0.05]">
                                            <Compass className="w-4 h-4" />
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </DashboardShell>
    )
}
