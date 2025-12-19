"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Zap, HelpCircle, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function NotFound() {
    return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-background relative overflow-hidden">
            {/* Glitch Background Effect */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03] -z-10" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-rose-500/10 rounded-full blur-[120px] -z-10" />

            <div className="text-center space-y-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="relative inline-block"
                >
                    <h1 className="text-9xl font-outfit font-black tracking-tighter opacity-10">404</h1>
                    <div className="absolute inset-0 flex items-center justify-center translate-y-4">
                        <div className="w-16 h-16 rounded-2xl bg-rose-500 flex items-center justify-center shadow-2xl shadow-rose-500/50">
                            <Zap className="w-8 h-8 text-white" />
                        </div>
                    </div>
                </motion.div>

                <div className="space-y-3">
                    <h2 className="text-3xl font-outfit font-bold">Neural Path Not Found</h2>
                    <p className="text-muted-foreground max-w-sm mx-auto leading-relaxed">
                        The intelligent sequence you requested does not exist in our current architecture.
                        The model might have been moved or archived.
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link href="/">
                        <Button size="lg" className="h-12 px-6 gap-2">
                            <ArrowLeft className="w-4 h-4" />
                            Return to Home
                        </Button>
                    </Link>
                    <Link href="/docs">
                        <Button variant="outline" size="lg" className="h-12 px-6 gap-2 border-white/10 hover:bg-white/5">
                            <HelpCircle className="w-4 h-4" />
                            Search Docs
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    )
}
