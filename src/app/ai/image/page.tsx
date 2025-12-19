"use client"

import * as React from "react"
import { motion } from "framer-motion"
import {
    ImageIcon,
    Sparkles,
    Settings2,
    Download,
    Share2,
    Trash2,
    Maximize2,
    History,
    Zap,
    ImageIcon as LucideImageIcon
} from "lucide-react"
import { DashboardShell } from "@/components/layout/Shell"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { useAiGenerator } from "@/hooks/useAiGenerator"
import { cn } from "@/lib/utils"

export default function AIImageGenPage() {
    const { generate, isProcessing, result, error } = useAiGenerator()
    const [prompt, setPrompt] = React.useState("")

    const handleGenerate = async () => {
        if (!prompt) return
        await generate(prompt, 'image')
    }
    return (
        <DashboardShell>
            <div className="space-y-8">
                <section className="flex flex-col md:flex-row gap-8">
                    {/* Prompt Side */}
                    <div className="flex-1 space-y-6">
                        <Card className="glass overflow-hidden border-primary/20">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-slate-900 dark:text-white">
                                    <Sparkles className="w-5 h-5 text-primary" />
                                    Prompt Builder
                                </CardTitle>
                                <CardDescription>Describe the image you want to generate in detail.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <textarea
                                    value={prompt}
                                    onChange={(e) => setPrompt(e.target.value)}
                                    className="w-full h-32 p-4 rounded-xl bg-background/50 border border-border focus:ring-2 focus:ring-primary/50 focus:outline-none resize-none transition-all placeholder:text-muted-foreground/50 text-foreground"
                                    placeholder="A futuristic city with floating neon signs, cyberpunk style, hyper-realistic, 8k resolution..."
                                />
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                    <SelectBox label="Aspect Ratio" value="16:9" />
                                    <SelectBox label="Style" value="Cyberpunk" />
                                    <SelectBox label="Quality" value="HD" />
                                    <SelectBox label="Upscale" value="2x" />
                                </div>
                                <Button
                                    onClick={handleGenerate}
                                    disabled={isProcessing || !prompt}
                                    className="w-full h-12 text-lg font-bold gap-2 shadow-lg shadow-primary/20"
                                >
                                    <Zap className={cn("w-5 h-5", isProcessing && "animate-pulse")} />
                                    {isProcessing ? "Synthesizing..." : "Generate Image"}
                                </Button>
                                {error && <p className="text-xs text-rose-500 font-medium">{error}</p>}
                            </CardContent>
                        </Card>

                        <div className="flex items-center justify-between">
                            <h3 className="font-outfit font-bold text-xl flex items-center gap-2 text-slate-900 dark:text-white">
                                <History className="w-5 h-5 opacity-60" />
                                Recent Generations
                            </h3>
                            <Button variant="ghost" size="sm">Clear All</Button>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            {[1, 2, 3, 4].map((i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="group relative aspect-square rounded-2xl overflow-hidden border border-border hover:border-primary/50 transition-all cursor-pointer"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-10 flex flex-col justify-end p-4">
                                        <div className="flex items-center justify-between">
                                            <div className="flex gap-2">
                                                <Button size="icon" variant="glass" className="w-8 h-8 rounded-lg"><Download className="w-4 h-4" /></Button>
                                                <Button size="icon" variant="glass" className="w-8 h-8 rounded-lg"><Share2 className="w-4 h-4" /></Button>
                                            </div>
                                            <Button size="icon" variant="glass" className="w-8 h-8 rounded-lg text-rose-500"><Trash2 className="w-4 h-4" /></Button>
                                        </div>
                                    </div>
                                    <div className="w-full h-full bg-accent animate-pulse relative">
                                        {(i === 1 && result) ? (
                                            <img
                                                src={result.output_url}
                                                alt="Generated"
                                                className="w-full h-full object-cover"
                                            />
                                        ) : (
                                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                                <LucideImageIcon className="w-12 h-12 opacity-10" />
                                            </div>
                                        )}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Settings Side */}
                    <div className="w-full md:w-80 space-y-6">
                        <Card className="glass">
                            <CardHeader>
                                <CardTitle className="text-lg flex items-center gap-2 text-slate-900 dark:text-white">
                                    <Settings2 className="w-4 h-4" />
                                    Parameters
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <SliderItem label="CFG Scale" value="7.5" />
                                <SliderItem label="Steps" value="30" />
                                <SliderItem label="Denoising" value="0.5" />
                                <div className="pt-4 border-t border-border">
                                    <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">Select Model</p>
                                    {["Vortex Vision 3.0", "Stable Diffusion XL", "DALL-E 3 Turbo"].map((model) => (
                                        <div key={model} className="flex items-center gap-2 mb-2 p-2 rounded-lg hover:bg-accent transition-colors cursor-pointer border border-transparent hover:border-border">
                                            <div className="w-2 h-2 rounded-full bg-primary" />
                                            <span className="text-sm font-medium">{model}</span>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="bg-primary/5 border-primary/20">
                            <CardContent className="p-6">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                                        <Zap className="w-5 h-5 text-primary" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold">Pro Plan Active</p>
                                        <p className="text-xs text-muted-foreground">4,512 credits left</p>
                                    </div>
                                </div>
                                <Button variant="outline" className="w-full text-xs font-bold border-primary/20 hover:bg-primary/10">Refill Credits</Button>
                            </CardContent>
                        </Card>
                    </div>
                </section>
            </div>
        </DashboardShell>
    )
}

function SelectBox({ label, value }: { label: string, value: string }) {
    return (
        <div className="p-2 rounded-lg glass border border-white/5 text-center cursor-pointer hover:border-primary/50 transition-colors">
            <p className="text-[10px] uppercase font-bold text-muted-foreground">{label}</p>
            <p className="text-xs font-medium text-slate-900 dark:text-white">{value}</p>
        </div>
    )
}

function SliderItem({ label, value }: { label: string, value: string }) {
    return (
        <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-medium">
                <span>{label}</span>
                <span className="text-primary">{value}</span>
            </div>
            <div className="h-1.5 w-full bg-accent rounded-full relative overflow-hidden">
                <div className="absolute top-0 left-0 h-full bg-primary w-[70%]" />
            </div>
        </div>
    )
}

// End of file
