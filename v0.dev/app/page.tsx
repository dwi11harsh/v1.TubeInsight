"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Youtube, Download, MessageSquare, Sparkles, ArrowRight, LinkIcon } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { NeoButton } from "@/components/ui/neo-button"
import { NeoCard, NeoCardContent, NeoCardDescription, NeoCardHeader, NeoCardTitle } from "@/components/ui/neo-card"
import { NeoInput } from "@/components/ui/neo-input"
import { MultiStepLoader } from "@/components/multi-step-loader"
import { AuthPopup } from "@/components/auth-popup"
import { useAuth } from "@/contexts/auth-context"

const features = [
  {
    icon: Download,
    title: "Bulk Downloads",
    description: "Download transcripts from entire playlists, channels, or individual videos with ease.",
  },
  {
    icon: MessageSquare,
    title: "AI Chat",
    description: "Chat with your favorite creators' content using advanced AI technology.",
  },
  {
    icon: Sparkles,
    title: "Smart Processing",
    description: "Intelligent transcript processing with real-time progress tracking.",
  },
]

export default function HomePage() {
  const [url, setUrl] = React.useState("")
  const [showLoader, setShowLoader] = React.useState(false)
  const [showAuthPopup, setShowAuthPopup] = React.useState(false)
  const [processingData, setProcessingData] = React.useState<any>(null)
  const { user, canProcessVideos } = useAuth()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!url.trim()) return

    setShowLoader(true)
  }

  const handleLoaderComplete = (data: any) => {
    console.log("Processing completed:", data)
    setProcessingData(data)
    setShowLoader(false)

    if (!user) {
      setShowAuthPopup(true)
    } else {
      // Check if user can process this many videos
      if (!canProcessVideos(data.videoCount)) {
        // TODO: Show upgrade prompt
        alert("You've reached your video limit. Please upgrade to process more videos.")
        return
      }
      // Navigate to dashboard
      window.location.href = "/chat"
    }
  }

  const handleLoaderClose = () => {
    setShowLoader(false)
  }

  const handleAuthSuccess = () => {
    setShowAuthPopup(false)
    setUrl("")
    // Navigate to dashboard with processing data
    window.location.href = "/chat"
  }

  const handleAuthClose = () => {
    setShowAuthPopup(false)
    setUrl("")
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-8 mb-16"
        >
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center neo-card"
          >
            <Youtube className="w-10 h-10 text-primary" />
          </motion.div>

          <div className="space-y-4">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="font-heading text-4xl md:text-6xl font-bold tracking-tight"
            >
              Transform YouTube Content
              <br />
              <span className="text-primary">Into Conversations</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
            >
              Download YouTube transcripts in bulk and chat with your favorite creators' content using AI. Turn videos
              into interactive conversations.
            </motion.p>
          </div>
        </motion.section>

        {/* URL Input Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="max-w-2xl mx-auto mb-16"
        >
          <NeoCard className="p-8">
            <NeoCardHeader className="text-center mb-6">
              <NeoCardTitle className="flex items-center justify-center gap-2">
                <LinkIcon className="w-6 h-6 text-primary" />
                Paste YouTube Link
              </NeoCardTitle>
              <NeoCardDescription>Enter a YouTube video, playlist, or channel URL to get started</NeoCardDescription>
            </NeoCardHeader>

            <NeoCardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="relative">
                  <NeoInput
                    type="url"
                    placeholder="https://youtube.com/watch?v=..."
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    className="pr-12"
                  />
                  <Youtube className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                </div>

                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <NeoButton
                    type="submit"
                    variant="primary"
                    size="lg"
                    className="w-full"
                    disabled={!url.trim() || showLoader}
                  >
                    Process Content
                    <ArrowRight className="w-4 h-4" />
                  </NeoButton>
                </motion.div>
              </form>
            </NeoCardContent>
          </NeoCard>
        </motion.section>

        {/* Features Section */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl font-bold mb-4">Powerful Features</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Everything you need to extract insights from YouTube content
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <NeoCard className="text-center h-full">
                  <NeoCardHeader>
                    <div className="mx-auto w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 neo-card">
                      <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                    <NeoCardTitle className="text-xl">{feature.title}</NeoCardTitle>
                  </NeoCardHeader>
                  <NeoCardContent>
                    <NeoCardDescription className="text-base leading-relaxed">{feature.description}</NeoCardDescription>
                  </NeoCardContent>
                </NeoCard>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* CTA Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="text-center"
        >
          <NeoCard className="max-w-2xl mx-auto p-8 bg-gradient-to-br from-primary/5 to-accent/5">
            <NeoCardHeader>
              <NeoCardTitle className="text-2xl mb-2">Ready to Get Started?</NeoCardTitle>
              <NeoCardDescription className="text-base">
                Join thousands of users who are already transforming their YouTube experience
              </NeoCardDescription>
            </NeoCardHeader>
            <NeoCardContent>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <NeoButton variant="primary" size="lg">
                    Start Free Trial
                  </NeoButton>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <NeoButton variant="secondary" size="lg">
                    View Pricing
                  </NeoButton>
                </motion.div>
              </div>
            </NeoCardContent>
          </NeoCard>
        </motion.section>
      </main>

      {/* MultiStepLoader Component */}
      <MultiStepLoader isOpen={showLoader} onClose={handleLoaderClose} url={url} onComplete={handleLoaderComplete} />

      <AuthPopup isOpen={showAuthPopup} onClose={handleAuthClose} onSuccess={handleAuthSuccess} />
    </div>
  )
}
