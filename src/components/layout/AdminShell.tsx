"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import {
    LayoutDashboard,
    Users,
    CreditCard,
    Shield,
    BarChart3,
    Settings,
    Zap,
    LogOut,
    ChevronRight,
    Menu,
    X,
    Database,
    Bell
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/Logo"
import { ModeToggle } from "@/components/mode-toggle"

const adminItems = [
    { name: "Global Stats", icon: LayoutDashboard, href: "/admin/dashboard" },
    { name: "User Registry", icon: Users, href: "/admin/users" },
    { name: "Subscriptions", icon: CreditCard, href: "/admin/plans" },
    { name: "System Logs", icon: Database, href: "/admin/logs" },
    { name: "Access Control", icon: Shield, href: "/admin/security" },
    { name: "Site Settings", icon: Settings, href: "/admin/settings" },
]

export function AdminShell({ children }: { children: React.ReactNode }) {
    const pathname = usePathname()
    const [isSidebarOpen, setIsSidebarOpen] = React.useState(true)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false)

    // Auto-collapse sidebar on smaller screens
    React.useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 1024) {
                setIsSidebarOpen(false)
            } else {
                setIsSidebarOpen(true)
            }
        }
        handleResize()
        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])

    return (
        <div className="flex h-screen overflow-hidden">
            {/* Mobile Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 lg:hidden"
                    />
                )}
            </AnimatePresence>

            {/* Admin Sidebar */}
            <motion.aside
                initial={false}
                animate={{
                    width: isSidebarOpen ? 280 : 80,
                    x: (typeof window !== 'undefined' && window.innerWidth < 1024)
                        ? (isMobileMenuOpen ? 0 : -280)
                        : 0
                }}
                className={cn(
                    "fixed lg:relative z-40 flex flex-col h-full bg-[#020617] text-white border-r border-white/10 transition-all duration-300 lg:translate-x-0 relative overflow-hidden",
                    !isSidebarOpen && "lg:w-20"
                )}
            >
                {/* Background Tint for Admin */}
                <div className="absolute inset-0 bg-primary/[0.03] pointer-events-none" />

                <div className="p-6 flex items-center justify-between z-10">
                    {isSidebarOpen ? (
                        <Link href="/" className="flex items-center gap-2 group">
                            <Logo iconSize={10} textSize="text-white" />
                            {/* Force text-white for Logo in sidebar */}
                        </Link>
                    ) : (
                        <div className="w-10 h-10 flex items-center justify-center">
                            <img
                                src="/icon.png"
                                alt="UpTurn AI Icon"
                                className="w-8 h-8 object-contain"
                            />
                        </div>
                    )}
                    <button
                        className="lg:hidden p-2 text-muted-foreground"
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <nav className="flex-1 px-4 space-y-2 mt-4 z-10">
                    {adminItems.map((item) => {
                        const isActive = pathname === item.href
                        return (
                            <Link key={item.name} href={item.href}>
                                <div className={cn(
                                    "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all group relative",
                                    isActive
                                        ? "bg-primary/10 text-primary border border-primary/20"
                                        : "text-slate-400 hover:bg-white/[0.05] hover:text-white"
                                )}>
                                    <item.icon className={cn("w-5 h-5", isActive ? "text-primary shadow-[0_0_15px_rgba(99,102,241,0.5)]" : "group-hover:scale-110 transition-transform")} />
                                    {isSidebarOpen && (
                                        <span className={cn("font-medium", isActive && "text-white")}>{item.name}</span>
                                    )}
                                    {isActive && (
                                        <motion.div
                                            layoutId="admin-active-indicator"
                                            className="absolute left-0 w-[4px] h-6 bg-primary rounded-r-full shadow-[0_0_15px_rgba(99,102,241,1)]"
                                        />
                                    )}
                                </div>
                            </Link>
                        )
                    })}
                </nav>

                <div className="p-4 border-t border-white/5 z-10 relative">
                    <div className="absolute inset-0 bg-primary/[0.02] pointer-events-none" />
                    <Button
                        asChild
                        variant="ghost"
                        className={cn("w-full justify-start gap-3 text-slate-400 hover:text-red-400 hover:bg-red-500/5 transition-colors cursor-pointer", !isSidebarOpen && "px-2")}
                    >
                        <Link href="/dashboard">
                            <LogOut className="w-5 h-5" />
                            {isSidebarOpen && <span>Exit Super Admin</span>}
                        </Link>
                    </Button>
                </div>

                <button
                    onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                    className="hidden lg:flex absolute -right-3 top-20 w-6 h-12 bg-[#0a0f25] items-center justify-center rounded-sm hover:bg-primary transition-colors border border-primary/20 z-20 text-white"
                >
                    <ChevronRight className={cn("w-4 h-4 transition-transform", isSidebarOpen && "rotate-180")} />
                </button>
            </motion.aside>

            {/* Main Admin Content */}
            <main className="flex-1 flex flex-col h-full relative overflow-hidden bg-background text-foreground">
                {/* Admin Header */}
                <header className="h-16 flex items-center justify-between px-4 lg:px-8 border-b border-primary/20 sticky top-0 z-30 bg-background/80 backdrop-blur-md">
                    <div className="flex items-center gap-4">
                        <button
                            className="lg:hidden p-2 -ml-2 text-muted-foreground hover:text-white transition-colors"
                            onClick={() => setIsMobileMenuOpen(true)}
                        >
                            <Menu className="w-6 h-6" />
                        </button>
                        <div className="flex flex-col">
                            <h2 className="text-lg lg:text-xl font-outfit font-bold text-foreground italic truncate">
                                {adminItems.find(i => i.href === pathname)?.name || "Super Admin"}
                            </h2>
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                <span className="text-[10px] text-muted-foreground font-bold tracking-widest uppercase">System Online</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="hidden sm:flex items-center gap-4 text-sm font-medium">
                            <div className="flex flex-col items-end">
                                <span className="text-muted-foreground text-[10px] uppercase tracking-widest font-bold">Today Revenue</span>
                                <span className="text-emerald-500 font-bold">$12,840.00</span>
                            </div>
                            <div className="w-[1px] h-8 bg-border" />
                            <div className="flex flex-col items-end text-muted-foreground">
                                <span className="text-[10px] uppercase tracking-widest font-bold">Active Servers</span>
                                <span className="text-foreground font-bold">48/50</span>
                            </div>
                        </div>
                        <div className="relative">
                            <ModeToggle />
                        </div>
                        <div className="relative">
                            <Bell className="w-5 h-5 text-muted-foreground hover:text-foreground cursor-pointer transition-colors" />
                            <div className="absolute -top-1 -right-1 w-2 h-2 bg-primary rounded-full" />
                        </div>
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-accent border border-primary/40 shadow-xl flex items-center justify-center font-bold text-white shadow-primary/20">
                            HQ
                        </div>
                    </div>
                </header>

                {/* Content Area */}
                <div className="flex-1 overflow-y-auto p-4 lg:p-10 custom-scrollbar relative">
                    {/* Background Noise/Texture for Admin */}
                    <div className="absolute inset-0 bg-grid-white/[0.01] pointer-events-none" />
                    <div className="max-w-7xl mx-auto space-y-10 z-10 relative">
                        {children}
                    </div>
                </div>

                {/* Background Decor */}
                <div className="fixed top-0 right-0 w-[1000px] h-[1000px] bg-primary/5 blur-[200px] -z-10 rounded-full" />
                <div className="fixed -bottom-[300px] -left-[100px] w-[800px] h-[800px] bg-accent/5 blur-[200px] -z-10 rounded-full" />
            </main>
        </div >
    )
}
