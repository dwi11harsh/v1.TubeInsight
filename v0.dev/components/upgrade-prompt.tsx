"use client"
import { motion, AnimatePresence } from "framer-motion"
import { Crown, X, Zap, MessageSquare, Video } from "lucide-react"
import { NeoButton } from "@/components/ui/neo-button"
import { NeoCard, NeoCardContent, NeoCardDescription, NeoCardHeader, NeoCardTitle } from "@/components/ui/neo-card"

interface UpgradePromptProps {
  isOpen: boolean
  onClose: () => void
  onUpgrade: () => void
  reason: "chat_limit" | "video_limit"
}

export function UpgradePrompt({ isOpen, onClose, onUpgrade, reason }: UpgradePromptProps) {
  const content = {
    chat_limit: {
      icon: MessageSquare,
      title: "Chat Limit Reached",
      description: "You've used all 5 free chat conversations. Upgrade to Premium for unlimited AI chats.",
      benefits: ["Unlimited AI conversations", "Priority processing", "Advanced features"],
    },
    video_limit: {
      icon: Video,
      title: "Video Limit Reached",
      description: "You've processed all 20 free videos. Upgrade to Premium for unlimited transcript processing.",
      benefits: ["Unlimited video processing", "Bulk downloads", "Priority support"],
    },
  }

  const { icon: Icon, title, description, benefits } = content[reason]

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="w-full max-w-md mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <NeoCard className="p-8 relative">
              <NeoButton variant="ghost" size="icon" className="absolute top-4 right-4" onClick={onClose}>
                <X className="w-4 h-4" />
              </NeoButton>

              <NeoCardHeader className="text-center mb-6">
                <motion.div
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="mx-auto w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mb-4 neo-card"
                >
                  <Icon className="w-8 h-8 text-accent" />
                </motion.div>
                <NeoCardTitle className="text-2xl mb-2">{title}</NeoCardTitle>
                <NeoCardDescription className="text-base">{description}</NeoCardDescription>
              </NeoCardHeader>

              <NeoCardContent>
                <div className="space-y-6">
                  <div className="space-y-3">
                    <h4 className="font-medium text-sm">Premium Benefits:</h4>
                    <ul className="space-y-2">
                      {benefits.map((benefit, index) => (
                        <motion.li
                          key={index}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}
                          className="flex items-center gap-2 text-sm text-muted-foreground"
                        >
                          <Zap className="w-3 h-3 text-primary" />
                          {benefit}
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col gap-3">
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <NeoButton variant="primary" size="lg" className="w-full" onClick={onUpgrade}>
                        <Crown className="w-4 h-4" />
                        Upgrade to Premium - $19/month
                      </NeoButton>
                    </motion.div>
                    <NeoButton variant="ghost" size="sm" className="w-full" onClick={onClose}>
                      Maybe Later
                    </NeoButton>
                  </div>
                </div>
              </NeoCardContent>
            </NeoCard>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
