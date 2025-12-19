"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
    MessageSquare,
    Send,
    Plus,
    Settings,
    Search,
    MoreVertical,
    User,
    Zap,
    Copy,
    RotateCcw,
    ThumbsUp,
    ThumbsDown,
    Paperclip
} from "lucide-react"
import { DashboardShell } from "@/components/layout/Shell"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const initialMessages = [
    { role: "assistant", content: "Hello! I am UpTurn AI, your advanced language model. How can I assist you in your innovation journey today?", time: "09:41 AM" },
    { role: "user", content: "Can you help me outline a strategy for launching a new fintech product in 2025?", time: "09:42 AM" },
    { role: "assistant", content: "Certainly! Launching a fintech product in 2025 requires a focus on AI-driven personalization, regulatory resilience, and seamless cross-border capabilities. Here's a structural outline:\n\n1. **Embedded AI**: Real-time fraud detection and personalized financial coaching.\n2. **Regulatory tech**: Automated compliance for global markets.\n3. **DeFi Bridges**: Connecting traditional banking with decentralized liquidity pools.", time: "09:43 AM" },
]

export default function AIChatPage() {
    const [messages, setMessages] = React.useState(initialMessages)
    const [input, setInput] = React.useState("")

    return (
        <DashboardShell>
            <div className="flex flex-col h-[calc(100vh-12rem)] max-w-5xl mx-auto glass rounded-2xl overflow-hidden border-white/5 relative">

                {/* Chat Header */}
                <div className="p-4 border-b border-border flex items-center justify-between bg-card/50 backdrop-blur-md">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                            <Zap className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                            <h3 className="font-bold text-sm text-slate-900 dark:text-white">Vortex-7 Deep Intelligence</h3>
                            <p className="text-[10px] text-emerald-500 font-medium tracking-wide uppercase">Active &bull; Low Latency</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button size="icon" variant="ghost" className="w-8 h-8"><Search className="w-4 h-4" /></Button>
                        <Button size="icon" variant="ghost" className="w-8 h-8"><Settings className="w-4 h-4" /></Button>
                        <Button size="icon" variant="ghost" className="w-8 h-8"><MoreVertical className="w-4 h-4" /></Button>
                    </div>
                </div>

                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar bg-black/5">
                    {messages.map((msg, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9, y: 10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ type: "spring", damping: 12, stiffness: 200, delay: index * 0.05 }}
                            className={cn(
                                "flex gap-4 max-w-3xl",
                                msg.role === "user" ? "ml-auto flex-row-reverse" : ""
                            )}
                        >
                            <div className={cn(
                                "w-8 h-8 rounded-lg shrink-0 flex items-center justify-center border border-white/10",
                                msg.role === "assistant" ? "bg-primary/20" : "bg-white/10"
                            )}>
                                {msg.role === "assistant" ? <Zap className="w-4 h-4 text-primary" /> : <User className="w-4 h-4" />}
                            </div>
                            <div className="space-y-2">
                                <div className={cn(
                                    "p-4 rounded-2xl text-sm leading-relaxed",
                                    msg.role === "assistant"
                                        ? "bg-card border border-border text-foreground"
                                        : "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                                )}>
                                    {msg.content.split('\n').map((line, i) => (
                                        <p key={i} className={i > 0 ? "mt-2" : ""}>{line}</p>
                                    ))}
                                </div>
                                <div className={cn(
                                    "flex items-center gap-4 px-1",
                                    msg.role === "user" ? "justify-end" : ""
                                )}>
                                    <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">{msg.time}</span>
                                    {msg.role === "assistant" && (
                                        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button className="text-muted-foreground hover:text-primary"><Copy className="w-3 h-3" /></button>
                                            <button className="text-muted-foreground hover:text-primary"><RotateCcw className="w-3 h-3" /></button>
                                            <button className="text-muted-foreground hover:text-emerald-500"><ThumbsUp className="w-3 h-3" /></button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Input Area */}
                <div className="p-6 border-t border-border bg-card/30 backdrop-blur-xl">
                    <div className="relative max-w-4xl mx-auto">
                        <input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Type your message to UpTurn AI..."
                            className="w-full bg-background/50 border border-border rounded-xl pl-12 pr-24 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-foreground"
                        />
                        <button className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors">
                            <Paperclip className="w-5 h-5" />
                        </button>
                        <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-2">
                            <Button size="sm" className="h-10 px-4 rounded-lg bg-primary shadow-lg shadow-primary/20">
                                <Send className="w-4 h-4 mr-2" />
                                Send
                            </Button>
                        </div>
                    </div>
                    <p className="text-[10px] text-center text-muted-foreground mt-4 uppercase tracking-[0.2em] font-medium">
                        Powered by Vortex Deep Intelligence v7.0.2
                    </p>
                </div>

                {/* Floating Gradient Accent */}
                <div className="absolute bottom-0 right-0 w-64 h-64 bg-primary/10 blur-3xl -z-10" />
            </div>
        </DashboardShell>
    )
}
