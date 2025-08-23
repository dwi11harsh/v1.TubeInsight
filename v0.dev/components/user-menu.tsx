"use client"
import { motion } from "framer-motion"
import { User, LogOut, Settings, Crown } from "lucide-react"
import { NeoButton } from "@/components/ui/neo-button"
import { useAuth } from "@/contexts/auth-context"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function UserMenu() {
  const { user, signOut } = useAuth()

  if (!user) return null

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <NeoButton variant="ghost" className="relative h-10 w-10 rounded-full p-0">
          <motion.img
            whileHover={{ scale: 1.05 }}
            src={user.picture}
            alt={user.name}
            className="h-10 w-10 rounded-full object-cover"
          />
        </NeoButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56 neo-card" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">{user.name}</p>
            <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="cursor-pointer">
          <User className="mr-2 h-4 w-4" />
          <span>Profile</span>
        </DropdownMenuItem>
        <DropdownMenuItem className="cursor-pointer">
          <Settings className="mr-2 h-4 w-4" />
          <span>Settings</span>
        </DropdownMenuItem>
        {user.plan === "premium" && (
          <DropdownMenuItem className="cursor-pointer">
            <Crown className="mr-2 h-4 w-4 text-yellow-500" />
            <span>Premium</span>
          </DropdownMenuItem>
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem className="cursor-pointer text-destructive" onClick={signOut}>
          <LogOut className="mr-2 h-4 w-4" />
          <span>Log out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
