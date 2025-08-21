import React, { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { MultiStepLoader } from "@/components/ui/multi-step-loader"
import { 
  Play, 
  MessageSquare, 
  Download, 
  ArrowRight,
  Youtube,
  Link,
  CheckCircle,
  Zap,
  Shield
} from "lucide-react"

interface HomeProps {
  onNavigate?: (page: string) => void
}

export function Home({ onNavigate }: HomeProps) {
  const [url, setUrl] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)
  const [steps, setSteps] = useState<Array<{
    id: string
    title: string
    status: "pending" | "loading" | "completed" | "error"
  }>>([
    { id: "1", title: "Verifying URL", status: "pending" },
    { id: "2", title: "Analyzing Content", status: "pending" },
    { id: "3", title: "Extracting Transcripts", status: "pending" },
    { id: "4", title: "Processing Complete", status: "pending" },
  ])
  const [currentVideo, setCurrentVideo] = useState<string>()

  const handleUrlSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!url) return

    setIsProcessing(true)
    
    // Simulate processing steps
    const stepTimings = [1000, 2000, 3000, 1000]
    const videoTitles = [
      "Building a Modern React App with TypeScript",
      "Advanced CSS Animations and Transitions",
      "Understanding JavaScript Closures",
      "React Performance Optimization Tips"
    ]

    for (let i = 0; i < steps.length; i++) {
      await new Promise(resolve => setTimeout(resolve, stepTimings[i]))
      
      if (i === 2) {
        // Simulate downloading multiple videos
        for (let j = 0; j < videoTitles.length; j++) {
          setCurrentVideo(videoTitles[j])
          await new Promise(resolve => setTimeout(resolve, 800))
        }
      }
      
      setSteps(prev => prev.map((step, index) => 
        index === i 
          ? { ...step, status: "completed" }
          : index < i 
            ? { ...step, status: "completed" }
            : index === i + 1
              ? { ...step, status: "loading" }
              : step
      ))
    }

    // Wait a bit then show auth prompt
    setTimeout(() => {
      setIsProcessing(false)
      // Show auth modal here
    }, 2000)
  }

  const features = [
    {
      icon: Youtube,
      title: "YouTube Integration",
      description: "Extract transcripts from videos, playlists, and entire channels"
    },
    {
      icon: MessageSquare,
      title: "AI Chat Interface",
      description: "Chat with your content as if talking to your favorite creators"
    },
    {
      icon: Download,
      title: "Bulk Downloads",
      description: "Download transcripts in bulk for offline analysis"
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Process multiple videos simultaneously with our optimized pipeline"
    },
    {
      icon: Shield,
      title: "Secure & Private",
      description: "Your data is encrypted and stored securely"
    },
    {
      icon: CheckCircle,
      title: "High Accuracy",
      description: "Advanced transcription technology for precise results"
    }
  ]

  return (
    <div className="min-h-screen pt-24">
      {/* Hero Section */}
      <section className="px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Extract, Download & 
              <span className="text-gradient-primary block">
                Chat with YouTube
              </span>
              Transcripts
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Transform YouTube videos into interactive conversations. Download transcripts 
              in bulk and chat with your favorite creators' content using AI.
            </p>
          </motion.div>

          {/* URL Input Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-2xl mx-auto mb-12"
          >
            <form onSubmit={handleUrlSubmit} className="space-y-4">
              <div className="card-neomorphic p-2">
                <div className="flex flex-col sm:flex-row gap-2">
                  <div className="flex-1 relative">
                    <Link className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <input
                      type="url"
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      placeholder="Paste YouTube URL (video, playlist, or channel)"
                      className="input-neomorphic w-full pl-12 pr-4"
                      required
                    />
                  </div>
                  <Button
                    type="submit"
                    variant="neomorphicPrimary"
                    size="lg"
                    className="sm:w-auto w-full"
                    disabled={!url || isProcessing}
                  >
                    {isProcessing ? (
                      <>Processing...</>
                    ) : (
                      <>
                        Start Processing
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </Button>
                </div>
              </div>
              
              <p className="text-sm text-muted-foreground">
                Supports individual videos, playlists, and entire channels
              </p>
            </form>
          </motion.div>

          {/* Quick Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto mb-20"
          >
            {[
              { number: "20", label: "Free Transcripts", icon: Download },
              { number: "5", label: "Free Chats", icon: MessageSquare },
              { number: "∞", label: "Unlimited Pro", icon: Zap }
            ].map((stat, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="card-neomorphic p-6 text-center"
              >
                <stat.icon className="w-8 h-8 text-primary mx-auto mb-2" />
                <div className="text-2xl font-bold text-gradient-primary">
                  {stat.number}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 py-20 bg-background-secondary">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Everything you need to
              <span className="text-gradient-primary"> unlock YouTube content</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Powerful tools to extract, analyze, and interact with YouTube content
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="card-neomorphic p-6 group"
              >
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="card-neomorphic p-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to transform your
              <span className="text-gradient-primary"> YouTube experience?</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Start extracting transcripts and chatting with your favorite content creators today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="neomorphicPrimary"
                size="lg"
                onClick={() => onNavigate?.("pricing")}
              >
                View Pricing
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button
                variant="neomorphic"
                size="lg"
              >
                Learn More
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Multi-step Loader */}
      <MultiStepLoader
        steps={steps}
        currentVideoTitle={currentVideo}
        isVisible={isProcessing}
      />
    </div>
  )
}