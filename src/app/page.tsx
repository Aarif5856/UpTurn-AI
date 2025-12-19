"use client"

import * as React from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Sparkles, Zap, ArrowRight, CheckCircle2, Globe, Shield, Zap as ZapIcon, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/Logo"
import { cn } from "@/lib/utils"
import { ModeToggle } from "@/components/mode-toggle"

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-border">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Logo className="opacity-90 hover:opacity-100 transition-opacity" />
          </Link>
          <div className="hidden md:flex items-center gap-1 px-1.5 py-1.5 rounded-full glass-sm border border-border backdrop-blur-md">
            <Link href="#features" className="px-5 py-1.5 rounded-full text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-all">Features</Link>
            <Link href="#templates" className="px-5 py-1.5 rounded-full text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-all">Templates</Link>
            <Link href="#pricing" className="px-5 py-1.5 rounded-full text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-all">Pricing</Link>
          </div>
          <div className="flex items-center gap-4">
            <ModeToggle />
            <Link href="/auth/login">
              <Button variant="ghost" size="sm">Log In</Button>
            </Link>
            <Link href="/dashboard">
              <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20">Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 px-6 py-2 rounded-full glass-sm border border-primary/20 text-xs font-semibold text-primary mb-6 shadow-xl shadow-primary/5">
              <Sparkles className="w-3.5 h-3.5" />
              Revolutionizing AI Deployment
            </span>
            <h1 className="text-5xl md:text-7xl font-outfit font-bold tracking-tight mb-8 max-w-4xl mx-auto leading-[1.1] text-foreground">
              The Ultimate Hub for <span className="text-gradient">AI SaaS Innovation</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              Launch enterprise-grade AI applications in minutes. UpTurn AI provides the full-stack infrastructure to scale your next-gen product.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/dashboard">
                <Button size="lg" className="h-14 px-8 text-lg font-bold shadow-2xl shadow-primary/30 group shimmer" style={{ animationDelay: '0.3s' }}>
                  Start Building
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="h-14 px-8 text-lg font-bold border-border hover:bg-accent">
                View Demo
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Hero Background Elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[800px] -z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[180px]" />
          <div className="absolute top-1/2 left-[10%] w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[150px]" />
          <div className="absolute bottom-0 right-[10%] w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[150px]" />
        </div>
      </section>

      {/* Feature Section */}
      <section id="features" className="py-24 bg-background relative border-t border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-outfit font-medium mb-4 text-muted-gradient italic">Precision-Engineered Components</h2>
            <p className="text-muted-foreground/80 max-w-xl mx-auto leading-relaxed font-medium">
              Every detail is crafted for marketplace perfection. Build beautiful, high-performing UIs with ease.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              icon={Zap}
              title="Next-Gen Speed"
              description="Optimized with Next.js 15 for lightning-fast delivery and SEO dominance."
            />
            <FeatureCard
              icon={Globe}
              title="Global Scalability"
              description="Edge-ready architecture built to handle millions of requests without breaking a sweat."
            />
            <FeatureCard
              icon={Shield}
              title="Enterprise Security"
              description="Built-in multi-factor authentication and role-based access control out of the box."
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-6 text-center glass rounded-[2rem] p-12 md:p-20 border-primary/20">
          <h2 className="text-4xl md:text-5xl font-outfit font-bold mb-6 text-foreground">Ready to scale your vision?</h2>
          <p className="text-lg text-muted-foreground mb-10 max-w-xl mx-auto">
            Join 1,000+ developers building the future of AI with UpTurn.
          </p>
          <Link href="/dashboard">
            <Button size="lg" className="h-14 px-10 text-lg font-bold shadow-2xl shadow-primary/40 shimmer" style={{ animationDelay: '0.9s' }}>
              Claim Your Access
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border bg-background">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <Link href="/" className="flex items-center gap-2">
            <Logo className="opacity-80 hover:opacity-100 transition-opacity" />
          </Link>
          <div className="flex items-center gap-8 text-sm text-muted-foreground">
            <Link href="/privacy" className="hover:text-foreground transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-foreground transition-colors">Terms</Link>
            <Link href="https://github.com" className="hover:text-foreground transition-colors">GitHub</Link>
            <Link href="https://x.com" className="hover:text-foreground transition-colors">X</Link>
          </div>
          <p className="text-sm text-muted-foreground">&copy; 2025 UpTurn AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

function FeatureCard({ icon: Icon, title, description }: { icon: any, title: string, description: string }) {
  return (
    <div className="group p-8 rounded-2xl border border-border glass transition-all hover:translate-y-[-8px] hover:border-primary/40 shadow-2xl hover:float-indigo card-shine">
      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
        <Icon className="w-6 h-6 text-primary" />
      </div>
      <h3 className="text-xl font-outfit font-bold mb-3 text-foreground">{title}</h3>
      <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
      <div className="mt-6 flex items-center gap-1 text-primary text-xs font-bold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">
        Learn More <ChevronRight className="w-3 h-3" />
      </div>
    </div>
  )
}
