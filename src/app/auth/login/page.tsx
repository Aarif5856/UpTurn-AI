"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Zap, Github, Globe, ArrowLeft, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"

export default function LoginPage() {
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
                className="w-full max-w-md z-10"
            >
                <Card className="glass border-border shadow-2xl float-indigo relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-3xl -z-10" />
                    <CardHeader className="text-center pb-2">
                        <div className="w-12 h-12 rounded-xl bg-primary mx-auto mb-4 flex items-center justify-center shimmer shadow-lg shadow-primary/30">
                            <Zap className="w-6 h-6 text-primary-foreground" />
                        </div>
                        <CardTitle className="text-3xl font-outfit font-bold text-muted-gradient italic">Welcome Back</CardTitle>
                        <CardDescription className="text-muted-foreground/60">Enter your credentials to access the intelligence hub.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6 pt-6">
                        <div className="grid grid-cols-2 gap-4">
                            <Button variant="outline" className="gap-2 border-border bg-accent/50 hover:bg-accent glass-sm text-foreground">
                                <Github className="w-4 h-4" /> Github
                            </Button>
                            <Button variant="outline" className="gap-2 border-border bg-accent/50 hover:bg-accent glass-sm text-foreground">
                                <Globe className="w-4 h-4" /> Google
                            </Button>
                        </div>

                        <div className="relative">
                            <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-border" /></div>
                            <div className="relative flex justify-center text-xs uppercase"><span className="bg-[#020617] px-4 text-muted-foreground font-bold tracking-widest text-[10px]">Or continue with</span></div>
                        </div>

                        <div className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest ml-1">Email Address</label>
                                <input type="email" placeholder="name@company.com" className="w-full p-3 rounded-xl bg-background/50 border border-border focus:ring-2 focus:ring-primary/30 focus:outline-none transition-all placeholder:text-muted-foreground/50 font-medium text-foreground" />
                            </div>
                            <div className="space-y-2">
                                <div className="flex justify-between items-center ml-1">
                                    <label className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Password</label>
                                    <Link href="/auth/forgot" className="text-[10px] text-primary hover:underline uppercase font-bold tracking-widest">Forgot Password?</Link>
                                </div>
                                <input type="password" placeholder="••••••••" className="w-full p-3 rounded-xl bg-background/50 border border-border focus:ring-2 focus:ring-primary/30 focus:outline-none transition-all placeholder:text-muted-foreground/50 font-medium text-foreground" />
                            </div>
                        </div>

                        <Link href="/dashboard" className="block">
                            <Button className="w-full h-12 font-bold text-lg shadow-xl shadow-primary/20 group shimmer">
                                Sign In <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </Link>

                        <p className="text-center text-sm text-muted-foreground">
                            Don&apos;t have an account? <Link href="/auth/register" className="text-primary hover:underline font-bold">Create one</Link>
                        </p>
                    </CardContent>
                </Card>
            </motion.div>
        </div>
    )
}
