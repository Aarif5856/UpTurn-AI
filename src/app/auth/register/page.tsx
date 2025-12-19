"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Zap, Github, Globe, ArrowLeft, ArrowRight, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"

export default function RegisterPage() {
    return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-background relative overflow-hidden">
            {/* Background Gradients & Grid */}
            <div className="absolute inset-0 bg-grid-white/[0.02] [mask-image:radial-gradient(white,transparent_85%)]" />
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 blur-[150px] -z-10" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/10 blur-[150px] -z-10" />

            <Link href="/" className="absolute top-8 left-8 flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group z-10">
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                Back to home
            </Link>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, type: "spring", damping: 15 }}
                className="w-full max-w-lg z-10"
            >
                <Card className="glass border-border shadow-2xl float-indigo relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-3xl -z-10" />
                    <CardHeader className="text-center pb-2">
                        <div className="w-12 h-12 rounded-xl bg-primary mx-auto mb-4 flex items-center justify-center shimmer shadow-lg shadow-primary/30">
                            <Zap className="w-6 h-6 text-primary-foreground" />
                        </div>
                        <CardTitle className="text-3xl font-outfit font-bold text-muted-gradient italic">Create Account</CardTitle>
                        <CardDescription className="text-muted-foreground/60">Start your journey with the world&apos;s most advanced AI kit.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6 pt-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest ml-1">Full Name</label>
                                <input type="text" placeholder="John Doe" className="w-full p-3 rounded-xl bg-background/50 border border-border focus:ring-2 focus:ring-primary/30 focus:outline-none transition-all placeholder:text-muted-foreground/50 font-medium text-foreground" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest ml-1">Email Address</label>
                                <input type="email" placeholder="john@doe.com" className="w-full p-3 rounded-xl bg-background/50 border border-border focus:ring-2 focus:ring-primary/30 focus:outline-none transition-all placeholder:text-muted-foreground/50 font-medium text-foreground" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest ml-1">Password</label>
                            <input type="password" placeholder="At least 8 characters" className="w-full p-3 rounded-xl bg-background/50 border border-border focus:ring-2 focus:ring-primary/30 focus:outline-none transition-all placeholder:text-muted-foreground/50 font-medium text-foreground" />
                        </div>

                        <div className="p-4 rounded-xl bg-muted/30 border border-border flex gap-4 glass-sm">
                            <ShieldCheck className="w-5 h-5 text-primary shrink-0" />
                            <p className="text-[11px] text-muted-foreground leading-relaxed">
                                By creating an account, you agree to our <span className="text-foreground font-bold">Data Governance Protocol</span> and <span className="text-foreground font-bold">Ethical AI Policies</span>.
                            </p>
                        </div>

                        <Link href="/dashboard" className="block">
                            <Button className="w-full h-12 font-bold text-lg shadow-xl shadow-primary/20 group shimmer border-none">
                                Initialize Account <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </Link>

                        <p className="text-center text-sm text-muted-foreground">
                            Already a member? <Link href="/auth/login" className="text-primary hover:underline font-bold">Sign In</Link>
                        </p>
                    </CardContent>
                </Card>
            </motion.div>
        </div>
    )
}
