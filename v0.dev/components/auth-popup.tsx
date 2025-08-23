"use client"
import { motion, AnimatePresence } from "framer-motion"
import { X, Chrome, Loader2 } from "lucide-react"
import { NeoButton } from "@/components/ui/neo-button"
import { NeoCard, NeoCardContent, NeoCardDescription, NeoCardHeader, NeoCardTitle } from "@/components/ui/neo-card"
import { useAuth } from "@/contexts/auth-context"

interface AuthPopupProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
}

export function AuthPopup({ isOpen, onClose, onSuccess }: AuthPopupProps) {
  const { signIn, isLoading } = useAuth()

  const handleGoogleSignIn = async () => {
    try {
      await signIn()
      onSuccess()
    } catch (error) {
      console.error("Authentication failed:", error)
    }
  }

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

              <NeoCardHeader className="text-center mb-8">
                <motion.div
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="mx-auto w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-4 neo-card"
                >
                  <Chrome className="w-8 h-8 text-primary" />
                </motion.div>
                <NeoCardTitle className="text-2xl mb-2">Welcome to TuebInsights</NeoCardTitle>
                <NeoCardDescription className="text-base">
                  Sign in with Google to access your transcripts and start chatting with your favorite creators' content
                </NeoCardDescription>
              </NeoCardHeader>

              <NeoCardContent>
                <div className="space-y-6">
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <NeoButton
                      variant="primary"
                      size="lg"
                      className="w-full"
                      onClick={handleGoogleSignIn}
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Signing in...
                        </>
                      ) : (
                        <>
                          <Chrome className="w-5 h-5" />
                          Continue with Google
                        </>
                      )}
                    </NeoButton>
                  </motion.div>

                  <div className="text-center space-y-4">
                    <div className="text-sm text-muted-foreground">
                      <p className="font-medium mb-2">Free Plan Includes:</p>
                      <ul className="space-y-1 text-xs">
                        <li>• Up to 20 video transcripts</li>
                        <li>• 5 AI chat conversations</li>
                        <li>• Basic transcript downloads</li>
                      </ul>
                    </div>

                    <div className="text-xs text-muted-foreground">
                      By signing in, you agree to our Terms of Service and Privacy Policy
                    </div>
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
