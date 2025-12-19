import React from "react"
import { cn } from "@/lib/utils"

interface LogoProps {
    className?: string
    iconSize?: number
    textSize?: string
}

export function Logo({ className, iconSize = 8, textSize = "text-xl" }: LogoProps) {
    return (
        <div className={cn("flex items-center gap-2 select-none", className)}>
            <div className={`relative w-${iconSize} h-${iconSize} flex items-center justify-center`}>
                <img
                    src="/icon.png"
                    alt="UpTurn AI"
                    className="w-full h-full object-contain"
                />
            </div>
            <span className={cn("font-outfit font-bold tracking-tight text-foreground", textSize)}>
                UpTurn <span className="text-primary">AI</span>
            </span>
        </div>
    )
}
