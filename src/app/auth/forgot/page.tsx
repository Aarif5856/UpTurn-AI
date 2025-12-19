"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Zap, ArrowLeft, ArrowRight, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"

export default function ForgotPassPage() {
    return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-background relative overflow-hidden">
            {/* Background Gradients & Grid */}
            <div className="absolute inset-0 bg-grid-white/[0.02] [mask-image:radial-gradient(white,transparent_85%)]" />
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 blur-[150px] -z-10" />

            <Link href="/auth/login" className="absolute top-8 left-8 flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group z-10">
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                Back to login
            </Link>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md z-10"
            >
                <Card className="glass border-border shadow-2xl float-indigo relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-3xl -z-10" />
                    <CardHeader className="text-center pb-2">
                        <div className="w-12 h-12 rounded-xl bg-primary mx-auto mb-4 flex items-center justify-center shimmer shadow-lg shadow-primary/30">
                            <Mail className="w-6 h-6 text-primary-foreground" />
                        </div>
                        <CardTitle className="text-3xl font-outfit font-bold text-muted-gradient italic">Reset Intelligence</CardTitle>
                        <CardDescription className="text-muted-foreground/60">Enter your email to receive a recovery link.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6 pt-6">
                        <div className="space-y-2">
                            <label className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest ml-1">Email Address</label>
                            <input type="email" placeholder="name@company.com" className="w-full p-3 rounded-xl bg-background/50 border border-border focus:ring-2 focus:ring-primary/30 focus:outline-none transition-all placeholder:text-muted-foreground/50 font-medium text-foreground" />
                        </div>

                        <Button className="w-full h-12 font-bold text-lg shadow-xl shadow-primary/20 group shimmer">
                            Send Recovery Link <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </Button>

                        <p className="text-center text-xs text-muted-foreground">
                            Remembered your password? <Link href="/auth/login" className="text-primary hover:underline font-bold">Sign In</Link>
                        </p>
                    </CardContent>
                </Card>
            </motion.div>
        </div>
    )
}
