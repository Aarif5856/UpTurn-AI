"use client"

import React, { createContext, useContext, useState, useOptimistic, useEffect, useTransition } from "react"

interface AppContextType {
  credits: number
  optimisticCredits: number
  isPending: boolean
  useCredit: (amount?: number) => void
  setCredits: (amount: number) => void
}

const AppContext = createContext<AppContextType | undefined>(undefined)

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [credits, setCreditsState] = useState(500) // Default starting credits
  const [isPending, startTransition] = useTransition()
  const [mounted, setMounted] = useState(false)

  // Hydration Guard
  useEffect(() => {
    setMounted(true)
    // In a real app, you'd fetch initial credits here
  }, [])

  const [optimisticCredits, addOptimisticCredit] = useOptimistic(
    credits,
    (state: number, amount: number) => state - amount
  )

  const useCredit = (amount: number = 1) => {
    startTransition(() => {
      addOptimisticCredit(amount)
      // Logic to actually update state after API call would go here
      // This is called by the hook/consumer
    })
  }

  const setCredits = (amount: number) => {
    setCreditsState(amount)
  }

  return (
    <AppContext.Provider
      value={{
        credits,
        optimisticCredits,
        isPending,
        useCredit,
        setCredits,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useAppContext() {
  const context = useContext(AppContext)
  if (context === undefined) {
    throw new Error("useAppContext must be used within an AppProvider")
  }
  return context
}
