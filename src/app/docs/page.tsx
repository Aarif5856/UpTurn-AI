"use client"

import { motion } from "framer-motion"
import {
    BookOpen,
    Search,
    HelpCircle,
    Zap,
    MessageSquare,
    Code,
    ArrowRight,
    ExternalLink,
    LifeBuoy
} from "lucide-react"
import { DashboardShell } from "@/components/layout/Shell"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"

export default function DocsPage() {
    return (
        <DashboardShell>
            <div className="max-w-5xl mx-auto space-y-12 pb-20">
                <section className="text-center">
                    <h1 className="text-4xl font-outfit font-bold tracking-tight mb-4">Command Center & Docs</h1>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Master the UpTurn AI ecosystem with our comprehensive guides and developer resources.</p>
                    <div className="mt-8 relative max-w-xl mx-auto">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <input type="text" placeholder="Search documentation..." className="w-full pl-12 pr-4 py-4 rounded-2xl bg-card border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 shadow-xl" />
                    </div>
                </section>

                {/* Categories Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <DocCategory icon={Zap} title="Getting Started" desc="Launch your first AI model in under 5 minutes." />
                    <DocCategory icon={Code} title="API Reference" desc="Comprehensive documentation for Vortex 7.0 protocols." />
                    <DocCategory icon={ShieldCheck} title="Security & Compliance" desc="Enterprise-grade data protection standards." />
                </div>

                {/* Content Section */}
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* Side Nav */}
                    <aside className="hidden lg:block space-y-8">
                        <div className="space-y-3">
                            <p className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">Fundamentals</p>
                            {["Architecture Overview", "Authentication Flow", "Model Selection", "Rate Limiting"].map((item) => (
                                <p key={item} className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer">{item}</p>
                            ))}
                        </div>
                        <div className="space-y-3">
                            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em]">Inference Engine</p>
                            {["Text synthesis", "Image generation", "Video pipelines", "Audio forge"].map((item) => (
                                <p key={item} className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer">{item}</p>
                            ))}
                        </div>
                    </aside>

                    {/* Main Article */}
                    <div className="lg:col-span-3 space-y-8">
                        <Card className="glass border-primary/20">
                            <CardHeader>
                                <CardTitle className="text-2xl">Integrate UpTurn AI in Minutes</CardTitle>
                                <CardDescription>Follow this step-by-step guide to connect your data streams.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="p-4 rounded-xl bg-slate-950 border border-border font-mono text-[13px] text-emerald-400">
                                    <p>npm install @upturn/sdk</p>
                                    <p className="mt-2 text-muted-foreground">// Initialize the Vortex client</p>
                                    <p>const client = new UpTurn({`{`}</p>
                                    <p className="ml-4 text-white">apiKey: process.env.VORTEX_KEY,</p>
                                    <p className="ml-4 text-white">region: &apos;us-east-1&apos;</p>
                                    <p>{`}`});</p>
                                </div>
                                <div className="space-y-4">
                                    <h4 className="font-bold">1. Obtain your API Secret</h4>
                                    <p className="text-sm text-muted-foreground leading-relaxed">Navigate to the <span className="text-primary hover:underline cursor-pointer">Security Settings</span> and generate a new production key. Maintain absolute secrecy of this credential.</p>

                                    <h4 className="font-bold">2. Select Your Model Alias</h4>
                                    <p className="text-sm text-muted-foreground leading-relaxed">Each model in the UpTurn network has a unique identifier. For general intelligence, use <span className="text-emerald-500 font-mono">vortex-7-pro</span>.</p>
                                </div>
                            </CardContent>
                        </Card>

                        <div className="bg-primary/5 border border-primary/20 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
                            <div className="flex items-center gap-6 text-center md:text-left">
                                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                                    <LifeBuoy className="w-8 h-8 text-primary" />
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold font-outfit">Priority Support Available</h4>
                                    <p className="text-sm text-muted-foreground">Get direct access to our engineering team for complex integrations.</p>
                                </div>
                            </div>
                            <Button size="lg" className="h-14 px-8 font-bold gap-2">Contact Specialists <ArrowRight className="w-4 h-4" /></Button>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardShell>
    )
}

function DocCategory({ icon: Icon, title, desc }: any) {
    return (
        <Card className="glass group hover:border-primary/50 transition-all cursor-pointer">
            <CardContent className="p-6">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-2">{title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed mb-4">{desc}</p>
                <div className="flex items-center gap-1.5 text-xs font-bold text-primary uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                    Open Guide <ExternalLink className="w-3 h-3" />
                </div>
            </CardContent>
        </Card>
    )
}

import { ShieldCheck } from "lucide-react"
