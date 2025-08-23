"use client"

import * as React from "react"
import { Moon, Sun, Monitor } from "lucide-react"
import { useTheme } from "next-themes"
import { motion, AnimatePresence } from "framer-motion"
import { NeoButton } from "@/components/ui/neo-button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export function ThemeToggle() {
  const { theme, setTheme, themes } = useTheme()
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <NeoButton variant="ghost" size="icon" disabled>
        <Sun className="h-5 w-5" />
      </NeoButton>
    )
  }

  const themeOptions = [
    { value: "light", label: "Light", icon: Sun },
    { value: "dark", label: "Dark", icon: Moon },
    { value: "system", label: "System", icon: Monitor },
  ]

  const currentThemeOption = themeOptions.find((option) => option.value === theme) || themeOptions[0]

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <NeoButton variant="ghost" size="icon" className="relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={theme}
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 180 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <currentThemeOption.icon className="h-5 w-5" />
            </motion.div>
          </AnimatePresence>
          <span className="sr-only">Toggle theme</span>
        </NeoButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="neo-card">
        {themeOptions.map((option) => (
          <DropdownMenuItem
            key={option.value}
            onClick={() => setTheme(option.value)}
            className={`cursor-pointer ${theme === option.value ? "bg-primary/10 text-primary" : ""}`}
          >
            <option.icon className="mr-2 h-4 w-4" />
            <span>{option.label}</span>
            {theme === option.value && (
              <motion.div
                layoutId="activeTheme"
                className="ml-auto w-2 h-2 bg-primary rounded-full"
                initial={false}
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
