import React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Check, Loader2, Play, Download, MessageSquare, X } from "lucide-react"

interface Step {
  id: string
  title: string
  description?: string
  status: "pending" | "loading" | "completed" | "error"
  data?: any
}

interface MultiStepLoaderProps {
  steps: Step[]
  currentVideoTitle?: string
  isVisible: boolean
  onClose?: () => void
}

export function MultiStepLoader({ 
  steps, 
  currentVideoTitle, 
  isVisible, 
  onClose 
}: MultiStepLoaderProps) {
  if (!isVisible) return null

  const getStepIcon = (status: Step["status"]) => {
    switch (status) {
      case "completed":
        return <Check className="w-5 h-5 text-success" />
      case "loading":
        return <Loader2 className="w-5 h-5 text-primary animate-spin" />
      case "error":
        return <X className="w-5 h-5 text-destructive" />
      default:
        return <div className="w-5 h-5 rounded-full bg-muted" />
    }
  }

  const completedSteps = steps.filter(step => step.status === "completed").length
  const totalSteps = steps.length
  const progressPercentage = (completedSteps / totalSteps) * 100

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        />

        {/* Modal */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="relative w-full max-w-lg"
        >
          <div className="card-neomorphic p-6">
            {/* Header */}
            <div className="text-center mb-6">
              <motion.div
                animate={{ 
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="w-16 h-16 mx-auto mb-4 rounded-3xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center"
              >
                <Play className="w-8 h-8 text-white" fill="currentColor" />
              </motion.div>
              
              <h2 className="text-2xl font-bold text-gradient-primary mb-2">
                Processing YouTube Content
              </h2>
              
              <p className="text-muted-foreground text-sm">
                Please wait while we extract and process your content
              </p>
            </div>

            {/* Progress Bar */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-foreground">
                  Progress
                </span>
                <span className="text-sm text-muted-foreground">
                  {completedSteps}/{totalSteps}
                </span>
              </div>
              
              <div className="h-2 bg-muted rounded-full overflow-hidden neomorphic-inset">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercentage}%` }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                />
              </div>
            </div>

            {/* Current Video */}
            {currentVideoTitle && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 p-4 rounded-2xl bg-secondary/50 border border-border"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Download className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground">
                      Currently Processing
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {currentVideoTitle}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Steps */}
            <div className="space-y-3">
              {steps.map((step, index) => (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`
                    flex items-start space-x-3 p-3 rounded-xl transition-all duration-300
                    ${step.status === "loading" ? "bg-primary/5 border border-primary/20" : ""}
                    ${step.status === "completed" ? "bg-success/5 border border-success/20" : ""}
                    ${step.status === "error" ? "bg-destructive/5 border border-destructive/20" : ""}
                  `}
                >
                  <div className="flex-shrink-0 mt-0.5">
                    {getStepIcon(step.status)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground">
                      {step.title}
                    </p>
                    {step.description && (
                      <p className="text-xs text-muted-foreground mt-1">
                        {step.description}
                      </p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* All completed - Show success */}
            {completedSteps === totalSteps && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                className="mt-6 text-center"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-3xl bg-gradient-to-br from-success to-success/80 flex items-center justify-center">
                  <MessageSquare className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-lg font-semibold text-success mb-2">
                  Processing Complete!
                </h3>
                
                <p className="text-sm text-muted-foreground mb-4">
                  Your transcripts are ready. Sign in to start chatting with your content.
                </p>
              </motion.div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}