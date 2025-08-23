"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { CheckCircle, Circle, Loader2, Youtube, List, User, AlertCircle } from "lucide-react"
import { NeoCard, NeoCardContent, NeoCardHeader, NeoCardTitle } from "@/components/ui/neo-card"
import { cn } from "@/lib/utils"

export interface LoaderStep {
  id: string
  title: string
  description: string
  status: "pending" | "loading" | "completed" | "error"
  videos?: string[]
}

interface MultiStepLoaderProps {
  isOpen: boolean
  onClose: () => void
  url: string
  onComplete: (data: any) => void
}

const getUrlType = (url: string): "video" | "playlist" | "channel" | "unknown" => {
  if (url.includes("watch?v=")) return "video"
  if (url.includes("playlist?list=")) return "playlist"
  if (url.includes("@") || url.includes("/c/") || url.includes("/channel/")) return "channel"
  return "unknown"
}

const getStepsForUrlType = (urlType: string): LoaderStep[] => {
  const baseSteps = [
    {
      id: "verify",
      title: "Verifying URL",
      description: "Checking if the YouTube URL is valid",
      status: "pending" as const,
    },
    {
      id: "analyze",
      title: "Analyzing Content",
      description: "Determining content type and structure",
      status: "pending" as const,
    },
  ]

  if (urlType === "video") {
    return [
      ...baseSteps,
      {
        id: "download",
        title: "Downloading Transcript",
        description: "Extracting transcript from video",
        status: "pending" as const,
      },
    ]
  } else if (urlType === "playlist") {
    return [
      ...baseSteps,
      {
        id: "fetch-videos",
        title: "Fetching Playlist Videos",
        description: "Getting all videos from the playlist",
        status: "pending" as const,
      },
      {
        id: "download",
        title: "Downloading Transcripts",
        description: "Processing transcripts for all videos",
        status: "pending" as const,
        videos: [],
      },
    ]
  } else if (urlType === "channel") {
    return [
      ...baseSteps,
      {
        id: "fetch-videos",
        title: "Fetching Channel Videos",
        description: "Getting recent videos from the channel",
        status: "pending" as const,
      },
      {
        id: "download",
        title: "Downloading Transcripts",
        description: "Processing transcripts for all videos",
        status: "pending" as const,
        videos: [],
      },
    ]
  }

  return baseSteps
}

export function MultiStepLoader({ isOpen, onClose, url, onComplete }: MultiStepLoaderProps) {
  const urlType = getUrlType(url)
  const [steps, setSteps] = React.useState<LoaderStep[]>(() => getStepsForUrlType(urlType))
  const [currentStepIndex, setCurrentStepIndex] = React.useState(0)

  const mockVideoTitles = [
    "Introduction to React Hooks",
    "Advanced TypeScript Patterns",
    "Building Modern UIs with Tailwind",
    "State Management Best Practices",
    "Performance Optimization Techniques",
    "Testing React Applications",
    "Deployment Strategies",
    "API Integration Patterns",
  ]

  React.useEffect(() => {
    if (!isOpen) return

    const processSteps = async () => {
      for (let i = 0; i < steps.length; i++) {
        // Update current step to loading
        setCurrentStepIndex(i)
        setSteps((prev) => prev.map((step, index) => (index === i ? { ...step, status: "loading" } : step)))

        // Simulate processing time
        await new Promise((resolve) => setTimeout(resolve, 2000))

        // Special handling for download step with videos
        if (steps[i].id === "download" && (urlType === "playlist" || urlType === "channel")) {
          const videosToProcess = mockVideoTitles.slice(0, Math.floor(Math.random() * 6) + 3)

          for (let j = 0; j < videosToProcess.length; j++) {
            setSteps((prev) =>
              prev.map((step, index) =>
                index === i
                  ? {
                      ...step,
                      videos: videosToProcess.slice(0, j + 1),
                      description: `Processing: ${videosToProcess[j]}`,
                    }
                  : step,
              ),
            )
            await new Promise((resolve) => setTimeout(resolve, 800))
          }
        }

        // Mark step as completed
        setSteps((prev) => prev.map((step, index) => (index === i ? { ...step, status: "completed" } : step)))
      }

      // All steps completed
      setTimeout(() => {
        onComplete({
          type: urlType,
          videoCount: urlType === "video" ? 1 : mockVideoTitles.length,
          transcripts: mockVideoTitles.map((title) => ({ title, content: "Mock transcript content..." })),
        })
      }, 1000)
    }

    processSteps()
  }, [isOpen, url, urlType, onComplete, steps.length])

  const getStepIcon = (step: LoaderStep, index: number) => {
    if (step.status === "completed") {
      return <CheckCircle className="w-5 h-5 text-green-500" />
    } else if (step.status === "loading") {
      return <Loader2 className="w-5 h-5 text-primary animate-spin" />
    } else if (step.status === "error") {
      return <AlertCircle className="w-5 h-5 text-destructive" />
    } else {
      return <Circle className="w-5 h-5 text-muted-foreground" />
    }
  }

  const getUrlTypeIcon = () => {
    switch (urlType) {
      case "video":
        return <Youtube className="w-5 h-5 text-primary" />
      case "playlist":
        return <List className="w-5 h-5 text-primary" />
      case "channel":
        return <User className="w-5 h-5 text-primary" />
      default:
        return <Youtube className="w-5 h-5 text-muted-foreground" />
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
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="w-full max-w-2xl mx-4"
          >
            <NeoCard className="p-8">
              <NeoCardHeader className="text-center mb-8">
                <div className="flex items-center justify-center gap-3 mb-4">
                  {getUrlTypeIcon()}
                  <NeoCardTitle className="text-2xl">
                    Processing {urlType.charAt(0).toUpperCase() + urlType.slice(1)}
                  </NeoCardTitle>
                </div>
                <div className="text-sm text-muted-foreground bg-muted/50 rounded-lg p-3 neo-inset">{url}</div>
              </NeoCardHeader>

              <NeoCardContent>
                <div className="space-y-6">
                  {steps.map((step, index) => (
                    <motion.div
                      key={step.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className={cn(
                        "flex items-start gap-4 p-4 rounded-xl transition-all duration-300",
                        step.status === "loading" && "bg-primary/5 neo-card",
                        step.status === "completed" && "bg-green-50 dark:bg-green-950/20",
                      )}
                    >
                      <div className="flex-shrink-0 mt-0.5">{getStepIcon(step, index)}</div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-medium text-sm">{step.title}</h3>
                          {step.status === "loading" && (
                            <motion.div
                              animate={{ scale: [1, 1.2, 1] }}
                              transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY }}
                              className="w-2 h-2 bg-primary rounded-full"
                            />
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{step.description}</p>

                        {/* Video list for download steps */}
                        {step.videos && step.videos.length > 0 && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            className="space-y-1"
                          >
                            {step.videos.map((video, videoIndex) => (
                              <motion.div
                                key={videoIndex}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: videoIndex * 0.1 }}
                                className="flex items-center gap-2 text-xs text-muted-foreground bg-background/50 rounded-md p-2"
                              >
                                <CheckCircle className="w-3 h-3 text-green-500 flex-shrink-0" />
                                <span className="truncate">{video}</span>
                              </motion.div>
                            ))}
                          </motion.div>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Progress bar */}
                <div className="mt-8">
                  <div className="flex justify-between text-sm text-muted-foreground mb-2">
                    <span>Progress</span>
                    <span>{Math.round(((currentStepIndex + 1) / steps.length) * 100)}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2 neo-inset">
                    <motion.div
                      className="bg-primary h-2 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${((currentStepIndex + 1) / steps.length) * 100}%` }}
                      transition={{ duration: 0.5 }}
                    />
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
