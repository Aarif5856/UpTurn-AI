"use client"

import { motion } from "framer-motion"
import { Shield, ChevronLeft } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function PrivacyPage() {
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
                    <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">Legal Documentation</div>
                </div>
            </nav>

            <main className="flex-1 max-w-4xl mx-auto px-6 py-20 relative z-10 w-full">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-12"
                >
                    <div className="space-y-4">
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
                            <Shield className="w-6 h-6 text-primary" />
                        </div>
                        <h1 className="text-4xl md:text-5xl font-outfit font-bold text-slate-900 dark:text-white tracking-tight">Privacy Policy</h1>
                        <p className="text-muted-foreground font-medium">Last updated: December 19, 2025</p>
                    </div>

                    <div className="prose prose-invert max-w-none space-y-8">
                        <section className="space-y-4">
                            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">1. Data Collection</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                We collect information you provide directly to us when you create an account, use our AI generation tools, or communicate with us. This includes your name, email address, and the prompts used within our AI ecosystem.
                            </p>
                        </section>

                        <section className="space-y-4">
                            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">2. Intelligence Processing</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                Our AI models process the data you input to generate results. We do not use your proprietary business data to train global models unless you explicitly opt into our "Model Fine-tuning" programs.
                            </p>
                        </section>

                        <section className="space-y-4">
                            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">3. Security</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                UpTurn AI implements enterprise-grade encryption for all data at rest and in transit. Our multi-tenant architecture ensures complete isolation between tenant environments.
                            </p>
                        </section>

                        <section className="space-y-4">
                            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">4. Your Rights</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                You have the right to access, correct, or delete your personal data at any time through our System Settings panel.
                            </p>
                        </section>
                    </div>

                    <div className="pt-10 border-t border-white/5 text-center">
                        <p className="text-sm text-muted-foreground mb-4 italic italic">Questions about our privacy standards?</p>
                        <Button variant="outline" className="glass hover:bg-white/5 border-white/10">
                            Contact Compliance Team
                        </Button>
                    </div>
                </motion.div>
            </main>

            <footer className="py-12 border-t border-border bg-background/50">
                <div className="max-w-4xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
                    <p className="text-xs text-muted-foreground">&copy; 2025 UpTurn AI. All rights reserved.</p>
                    <div className="flex items-center gap-6">
                        <Link href="/terms" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </footer>
        </div>
    )
}
