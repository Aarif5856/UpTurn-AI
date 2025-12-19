"use client"

import { motion } from "framer-motion"
import { Scale, ChevronLeft } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function TermsPage() {
    return (
        <div className="min-h-screen bg-transparent relative overflow-hidden flex flex-col">
            {/* Background Grid */}
            <div className="fixed inset-0 bg-grid-white/[0.02] -z-10" />
            <div className="fixed inset-0 bg-gradient-to-tr from-primary/5 via-transparent to-accent/5 -z-10" />

            <nav className="border-b border-white/5 bg-background/50 backdrop-blur-md sticky top-0 z-50">
                <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2 group">
                        <ChevronLeft className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                        <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">Back to Home</span>
                    </Link>
                    <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent">Legal Documentation</div>
                </div>
            </nav>

            <main className="flex-1 max-w-4xl mx-auto px-6 py-20 relative z-10 w-full">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-12"
                >
                    <div className="space-y-4">
                        <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center border border-accent/20">
                            <Scale className="w-6 h-6 text-accent" />
                        </div>
                        <h1 className="text-4xl md:text-5xl font-outfit font-bold text-slate-900 dark:text-white tracking-tight">Terms of Service</h1>
                        <p className="text-muted-foreground font-medium">Last updated: December 19, 2025</p>
                    </div>

                    <div className="prose prose-invert max-w-none space-y-8">
                        <section className="space-y-4">
                            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">1. Service Acceptance</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                By accessing UpTurn AI, you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, you are prohibited from using or accessing this site.
                            </p>
                        </section>

                        <section className="space-y-4">
                            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">2. Usage License</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                Permission is granted to temporarily use UpTurn AI's services for personal or commercial development. This is the grant of a license, not a transfer of title, and under this license, you may not reverse engineer the core AI synthesis engines.
                            </p>
                        </section>

                        <section className="space-y-4">
                            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">3. Content Ownership</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                All AI-generated outputs (images, text, video) created using UpTurn AI are the sole property of the user, provided your account remains in good standing according to your subscription tier.
                            </p>
                        </section>

                        <section className="space-y-4">
                            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">4. Limitations</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                In no event shall UpTurn AI or its suppliers be liable for any damages arising out of the use or inability to use the materials on UpTurn AI's internet site.
                            </p>
                        </section>
                    </div>

                    <div className="pt-10 border-t border-white/5 text-center">
                        <p className="text-sm text-muted-foreground mb-4 italic">Need more clarification on our terms?</p>
                        <Button variant="outline" className="glass hover:bg-white/5 border-white/10">
                            View Developer Agreement
                        </Button>
                    </div>
                </motion.div>
            </main>

            <footer className="py-12 border-t border-white/5 bg-background/50">
                <div className="max-w-4xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
                    <p className="text-xs text-muted-foreground">&copy; 2025 UpTurn AI. All rights reserved.</p>
                    <div className="flex items-center gap-6">
                        <Link href="/privacy" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Privacy Policy</Link>
                    </div>
                </div>
            </footer>
        </div>
    )
}
