"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Logo } from "@/components/Logo"
import {
    LayoutDashboard,
    Settings,
    CreditCard,
    Users,
    BarChart3,
    Zap,
    Image as ImageIcon,
    MessageSquare,
    Video,
    FileText,
    HelpCircle,
    LogOut,
    ChevronRight,
    Menu,
    X,
    Shield,
    User
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ModeToggle } from "@/components/mode-toggle"
import { useAppContext } from "@/context/AppContext"

const sidebarItems = [
    { name: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
    { name: "AI Image Gen", icon: ImageIcon, href: "/ai/image" },
    { name: "AI Chat", icon: MessageSquare, href: "/ai/chat" },
    { name: "AI Video", icon: Video, href: "/ai/video" },
    { name: "Analytics", icon: BarChart3, href: "/analytics" },
    { name: "Billing", icon: CreditCard, href: "/billing" },
    { name: "Team", icon: Users, href: "/team" },
    { name: "Settings", icon: Settings, href: "/settings" },
]

export function DashboardShell({ children }: { children: React.ReactNode }) {
    const pathname = usePathname()
    const [isSidebarOpen, setIsSidebarOpen] = React.useState(true)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false)
    const { optimisticCredits } = useAppContext()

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

            {/* Sidebar */}
            <motion.aside
                initial={false}
                animate={{
                    width: isSidebarOpen ? 280 : 80,
                    x: (typeof window !== 'undefined' && window.innerWidth < 1024)
                        ? (isMobileMenuOpen ? 0 : -280)
                        : 0
                }}
                className={cn(
                    "fixed lg:relative z-40 flex flex-col h-full glass border-r border-white/10 transition-transform duration-300 lg:translate-x-0",
                    !isSidebarOpen && "lg:w-20"
                )}
            >
                <div className="p-6 flex items-center justify-between">
                    {isSidebarOpen ? (
                        <Link href="/" className="flex items-center gap-2 group">
                            <Logo iconSize={10} />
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

                <nav className="flex-1 px-4 space-y-2 mt-4">
                    {sidebarItems.map((item) => {
                        const isActive = pathname === item.href
                        return (
                            <Link key={item.name} href={item.href}>
                                <div className={cn(
                                    "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all group relative",
                                    isActive
                                        ? "bg-white/[0.05] text-white"
                                        : "text-muted-foreground hover:bg-white/[0.03] hover:text-foreground"
                                )}>
                                    <item.icon className={cn("w-5 h-5", isActive ? "text-primary shadow-[0_0_15px_rgba(99,102,241,0.5)]" : "group-hover:scale-110 transition-transform")} />
                                    {isSidebarOpen && (
                                        <span className={cn("font-medium", isActive && "text-white")}>{item.name}</span>
                                    )}
                                    {isActive && (
                                        <>
                                            <motion.div
                                                layoutId="active-indicator"
                                                className="absolute left-0 w-[3px] h-6 bg-primary rounded-r-full shadow-[0_0_10px_rgba(99,102,241,0.8)] animate-pulse-glow"
                                            />
                                            <div className="absolute inset-x-0 inset-y-0 bg-primary/5 rounded-lg -z-10 animate-pulse" />
                                        </>
                                    )}
                                </div>
                            </Link>
                        )
                    })}
                </nav>

                <div className="p-4 border-t border-border space-y-2">
                    <Button
                        asChild
                        variant="ghost"
                        className={cn("w-full justify-start gap-3 text-primary bg-primary/5 hover:bg-primary/10 border border-primary/20", !isSidebarOpen && "px-2")}
                    >
                        <Link href="/admin/dashboard">
                            <Shield className="w-5 h-5" />
                            {isSidebarOpen && <span className="font-bold text-xs uppercase tracking-widest">Super Admin</span>}
                        </Link>
                    </Button>
                    <Button
                        asChild
                        variant="ghost"
                        className={cn("w-full justify-start gap-3 text-muted-foreground hover:text-white hover:bg-white/5 transition-colors", !isSidebarOpen && "px-2")}
                    >
                        <Link href="/auth/login">
                            <LogOut className="w-5 h-5" />
                            {isSidebarOpen && <span>Sign Out</span>}
                        </Link>
                    </Button>
                </div>

                <button
                    onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                    className="hidden lg:flex absolute -right-3 top-20 w-6 h-12 bg-border items-center justify-center rounded-sm hover:bg-primary transition-colors border border-border"
                >
                    <ChevronRight className={cn("w-4 h-4 text-foreground transition-transform", isSidebarOpen && "rotate-180")} />
                </button>
            </motion.aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col h-full relative overflow-hidden">
                {/* Header */}
                <header className="h-16 flex items-center justify-between px-4 lg:px-8 border-b border-white/5 glass sticky top-0 z-10 gap-4">
                    <div className="flex items-center gap-4">
                        <button
                            className="lg:hidden p-2 -ml-2 text-muted-foreground hover:text-white transition-colors"
                            onClick={() => setIsMobileMenuOpen(true)}
                        >
                            <Menu className="w-6 h-6" />
                        </button>
                        <h2 className="text-lg lg:text-xl font-outfit font-bold text-muted-gradient italic truncate">
                            {sidebarItems.find(i => i.href === pathname)?.name || "Dashboard"}
                        </h2>
                    </div>
                    <div className="flex items-center gap-4">
                        <div
                            className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full glass-sm border border-border shimmer"
                            style={{ animationDelay: '1.2s' }}
                        >
                            <Zap className="w-3.5 h-3.5 text-primary shadow-[0_0_8px_rgba(99,102,241,0.5)]" />
                            <span className="text-xs font-bold text-slate-900 dark:text-white tracking-wide">
                                {optimisticCredits.toLocaleString()} Credits
                            </span>
                        </div>
                        <ModeToggle />
                        <Link href="/docs">
                            <Button variant="outline" size="sm">Docs</Button>
                        </Link>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon" className="rounded-full h-9 w-9 p-0 border border-white/10 hover:bg-white/5">
                                    <div className="h-full w-full rounded-full bg-gradient-to-tr from-primary to-accent border border-white/20 shadow-lg flex items-center justify-center">
                                        <User className="w-4 h-4 text-white/50" />
                                    </div>
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className="w-56" align="end" forceMount>
                                <DropdownMenuLabel className="font-normal">
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium leading-none">User</p>
                                        <p className="text-xs leading-none text-muted-foreground">
                                            user@example.com
                                        </p>
                                    </div>
                                </DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem asChild>
                                    <Link href="/settings">
                                        <User className="mr-2 h-4 w-4" />
                                        <span>Profile</span>
                                    </Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem asChild>
                                    <Link href="/settings">
                                        <Settings className="mr-2 h-4 w-4" />
                                        <span>Settings</span>
                                    </Link>
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem asChild>
                                    <Link href="/auth/login">
                                        <LogOut className="mr-2 h-4 w-4" />
                                        <span>Log out</span>
                                    </Link>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </header>

                {/* Content Area */}
                <div className="flex-1 overflow-y-auto p-4 lg:p-8 custom-scrollbar">
                    <div className="max-w-6xl mx-auto space-y-8">
                        {children}
                    </div>
                </div>

                {/* Background Gradients */}
                <div className="fixed top-0 right-0 w-[500px] h-[500px] bg-primary/10 blur-[150px] -z-10 rounded-full" />
                <div className="fixed bottom-0 left-[20%] w-[400px] h-[400px] bg-accent/10 blur-[150px] -z-10 rounded-full" />
            </main>
        </div>
    )
}
