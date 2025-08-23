"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Youtube, MessageSquare, CreditCard, Menu, X, Home, Settings, HelpCircle } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { UserMenu } from "@/components/user-menu"
import { NeoButton } from "@/components/ui/neo-button"
import { useAuth } from "@/contexts/auth-context"
import { cn } from "@/lib/utils"

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/chat", label: "Chat", icon: MessageSquare, requiresAuth: true },
  { href: "/pricing", label: "Pricing", icon: CreditCard },
]

const mobileOnlyItems = [
  { href: "/settings", label: "Settings", icon: Settings, requiresAuth: true },
  { href: "/help", label: "Help", icon: HelpCircle },
]

export function Navigation() {
  const [isOpen, setIsOpen] = React.useState(false)
  const { user, signIn } = useAuth()
  const pathname = usePathname()

  React.useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  React.useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener("keydown", handleEscape)
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }

    return () => {
      document.removeEventListener("keydown", handleEscape)
      document.body.style.overflow = "unset"
    }
  }, [isOpen])

  const handleNavClick = (item: (typeof navItems)[0]) => {
    if (item.requiresAuth && !user) {
      signIn()
      return
    }
    setIsOpen(false)
  }

  const isActiveRoute = (href: string) => {
    if (href === "/") {
      return pathname === "/"
    }
    return pathname.startsWith(href)
  }

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
      >
        <div className="container flex h-16 max-w-screen-2xl items-center justify-between px-4">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link href="/" className="flex items-center space-x-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground neo-card">
                <Youtube className="h-4 w-4" />
              </div>
              <span className="font-heading text-xl font-bold">TuebInsights</span>
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item, index) => {
              const isActive = isActiveRoute(item.href)
              return (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => handleNavClick(item)}
                    className={cn(
                      "flex items-center space-x-2 text-sm font-medium transition-all duration-200 hover:text-primary relative px-3 py-2 rounded-lg",
                      isActive
                        ? "text-primary bg-primary/10"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/50",
                    )}
                  >
                    <item.icon className="h-4 w-4" />
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute inset-0 bg-primary/10 rounded-lg -z-10"
                        initial={false}
                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                  </Link>
                </motion.div>
              )
            })}
          </div>

          <div className="flex items-center space-x-4">
            <ThemeToggle />

            {user ? (
              <UserMenu />
            ) : (
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <NeoButton variant="primary" size="sm" onClick={signIn}>
                  Sign In
                </NeoButton>
              </motion.div>
            )}

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <NeoButton
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(!isOpen)}
                className={cn("relative", isOpen && "bg-muted")}
              >
                <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
                  {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </motion.div>
              </NeoButton>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="border-t border-border md:hidden bg-background/95 backdrop-blur"
            >
              <div className="container px-4 py-6">
                <div className="space-y-4">
                  {/* Main Navigation Items */}
                  <div className="space-y-2">
                    {navItems.map((item, index) => {
                      const isActive = isActiveRoute(item.href)
                      return (
                        <motion.div
                          key={item.href}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.1 }}
                        >
                          <Link
                            href={item.href}
                            onClick={() => handleNavClick(item)}
                            className={cn(
                              "flex items-center space-x-3 text-base font-medium p-3 rounded-xl transition-all duration-200",
                              isActive
                                ? "text-primary bg-primary/10 neo-card"
                                : "text-muted-foreground hover:text-foreground hover:bg-muted/50",
                            )}
                          >
                            <item.icon className="h-5 w-5" />
                            <span>{item.label}</span>
                            {item.requiresAuth && !user && (
                              <span className="text-xs bg-accent/20 text-accent px-2 py-1 rounded-full">
                                Sign in required
                              </span>
                            )}
                          </Link>
                        </motion.div>
                      )
                    })}
                  </div>

                  {user && (
                    <>
                      <div className="border-t border-border pt-4">
                        <div className="space-y-2">
                          {mobileOnlyItems.map((item, index) => (
                            <motion.div
                              key={item.href}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.3, delay: (navItems.length + index) * 0.1 }}
                            >
                              <Link
                                href={item.href}
                                onClick={() => setIsOpen(false)}
                                className="flex items-center space-x-3 text-base font-medium text-muted-foreground hover:text-foreground p-3 rounded-xl hover:bg-muted/50 transition-all duration-200"
                              >
                                <item.icon className="h-5 w-5" />
                                <span>{item.label}</span>
                              </Link>
                            </motion.div>
                          ))}
                        </div>
                      </div>

                      <div className="border-t border-border pt-4">
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: 0.4 }}
                          className="flex items-center space-x-3 p-3 bg-muted/30 rounded-xl"
                        >
                          <img
                            src={user.picture || "/placeholder.svg"}
                            alt={user.name}
                            className="w-10 h-10 rounded-full object-cover"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">{user.name}</p>
                            <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                            <p className="text-xs text-primary capitalize">{user.plan} Plan</p>
                          </div>
                        </motion.div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 md:hidden"
            onClick={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  )
}
