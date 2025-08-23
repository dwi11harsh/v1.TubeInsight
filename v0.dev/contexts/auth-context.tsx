"use client"

import * as React from "react"
import { authService } from "@/lib/auth"

interface User {
  id: string
  email: string
  name: string
  picture: string
  createdAt: string
  plan: "free" | "premium"
  usage: {
    chatsUsed: number
    videosProcessed: number
  }
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  signIn: () => Promise<void>
  signOut: () => Promise<void>
  updateUsage: (usage: Partial<User["usage"]>) => void
  canProcessVideos: (count: number) => boolean
  canChat: () => boolean
}

const AuthContext = React.createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<User | null>(null)
  const [isLoading, setIsLoading] = React.useState(true)

  React.useEffect(() => {
    // Check for existing user on mount
    const currentUser = authService.getCurrentUser()
    setUser(currentUser)
    setIsLoading(false)
  }, [])

  const signIn = async () => {
    setIsLoading(true)
    try {
      const user = await authService.signInWithGoogle()
      setUser(user)
    } catch (error) {
      console.error("Sign in failed:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const signOut = async () => {
    setIsLoading(true)
    try {
      await authService.signOut()
      setUser(null)
    } catch (error) {
      console.error("Sign out failed:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const updateUsage = (usage: Partial<User["usage"]>) => {
    if (user) {
      authService.updateUserUsage(user.id, usage)
      setUser((prev) => (prev ? { ...prev, usage: { ...prev.usage, ...usage } } : null))
    }
  }

  const canProcessVideos = (count: number) => {
    return user ? authService.canProcessMoreVideos(user, count) : false
  }

  const canChat = () => {
    return user ? authService.canChat(user) : false
  }

  const value = {
    user,
    isLoading,
    signIn,
    signOut,
    updateUsage,
    canProcessVideos,
    canChat,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = React.useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
