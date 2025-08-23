"use client"
import { motion } from "framer-motion"
import { MessageSquare, Video, Crown } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"
import { Progress } from "@/components/ui/progress"

export function UsageIndicator() {
  const { user } = useAuth()

  if (!user) return null

  const chatProgress = (user.usage.chatsUsed / (user.plan === "premium" ? 100 : 5)) * 100
  const videoProgress = (user.usage.videosProcessed / (user.plan === "premium" ? 1000 : 20)) * 100

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4 p-4 bg-muted/50 rounded-xl neo-inset"
    >
      <div className="flex items-center justify-between">
        <h3 className="font-medium text-sm">Usage Overview</h3>
        {user.plan === "premium" && (
          <div className="flex items-center gap-1 text-xs text-yellow-600 dark:text-yellow-400">
            <Crown className="w-3 h-3" />
            Premium
          </div>
        )}
      </div>

      <div className="space-y-3">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-3 h-3" />
              <span>Chats</span>
            </div>
            <span className="text-muted-foreground">
              {user.usage.chatsUsed}/{user.plan === "premium" ? "∞" : "5"}
            </span>
          </div>
          <Progress value={Math.min(chatProgress, 100)} className="h-1" />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <Video className="w-3 h-3" />
              <span>Videos</span>
            </div>
            <span className="text-muted-foreground">
              {user.usage.videosProcessed}/{user.plan === "premium" ? "∞" : "20"}
            </span>
          </div>
          <Progress value={Math.min(videoProgress, 100)} className="h-1" />
        </div>
      </div>
    </motion.div>
  )
}
