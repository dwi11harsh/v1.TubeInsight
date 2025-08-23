"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { MessageSquare, Download, Video, Send, Bot, User, Sparkles } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { NeoButton } from "@/components/ui/neo-button"
import { NeoCard, NeoCardContent, NeoCardDescription, NeoCardHeader, NeoCardTitle } from "@/components/ui/neo-card"
import { NeoInput } from "@/components/ui/neo-input"
import { UsageIndicator } from "@/components/usage-indicator"
import { useAuth } from "@/contexts/auth-context"
import { cn } from "@/lib/utils"

interface Message {
  id: string
  type: "user" | "assistant"
  content: string
  timestamp: Date
}

interface Transcript {
  id: string
  title: string
  videoId: string
  content: string
  duration: string
  thumbnail: string
  createdAt: Date
}

// Mock transcripts data
const mockTranscripts: Transcript[] = [
  {
    id: "1",
    title: "Introduction to React Hooks",
    videoId: "abc123",
    content:
      "Welcome to this comprehensive guide on React Hooks. In this video, we'll explore useState, useEffect, and custom hooks...",
    duration: "15:32",
    thumbnail: "/react-hooks-tutorial.png",
    createdAt: new Date("2024-01-15"),
  },
  {
    id: "2",
    title: "Advanced TypeScript Patterns",
    videoId: "def456",
    content:
      "Today we're diving deep into advanced TypeScript patterns including conditional types, mapped types, and utility types...",
    duration: "22:18",
    thumbnail: "/typescript-patterns.png",
    createdAt: new Date("2024-01-14"),
  },
  {
    id: "3",
    title: "Building Modern UIs with Tailwind",
    videoId: "ghi789",
    content:
      "Let's create beautiful, responsive user interfaces using Tailwind CSS. We'll cover utility classes, responsive design...",
    duration: "18:45",
    thumbnail: "/tailwind-css-ui.png",
    createdAt: new Date("2024-01-13"),
  },
]

export default function ChatPage() {
  const { user, canChat, updateUsage } = useAuth()
  const [selectedTranscript, setSelectedTranscript] = React.useState<Transcript | null>(null)
  const [messages, setMessages] = React.useState<Message[]>([])
  const [inputMessage, setInputMessage] = React.useState("")
  const [isLoading, setIsLoading] = React.useState(false)
  const messagesEndRef = React.useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  React.useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputMessage.trim() || !selectedTranscript || !user) return

    if (!canChat()) {
      alert("You've reached your chat limit. Please upgrade to continue chatting.")
      return
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: inputMessage,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputMessage("")
    setIsLoading(true)

    // Simulate AI response
    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "assistant",
        content: `Based on the transcript of "${selectedTranscript.title}", I can help you understand the key concepts. ${inputMessage.includes("explain") ? "Let me break down the main points for you..." : "Here's what I found relevant to your question..."} The video covers important aspects that relate to your query about the content.`,
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, assistantMessage])
      setIsLoading(false)

      // Update usage
      updateUsage({ chatsUsed: (user.usage.chatsUsed || 0) + 1 })
    }, 2000)
  }

  const handleDownloadTranscript = (transcript: Transcript) => {
    const blob = new Blob([transcript.content], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${transcript.title}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const startNewChat = (transcript: Transcript) => {
    setSelectedTranscript(transcript)
    setMessages([
      {
        id: "welcome",
        type: "assistant",
        content: `Hi! I'm ready to chat about "${transcript.title}". Ask me anything about the content, key concepts, or specific parts you'd like me to explain.`,
        timestamp: new Date(),
      },
    ])
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-12">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Please sign in to access your transcripts</h1>
            <NeoButton variant="primary" onClick={() => (window.location.href = "/")}>
              Go to Home
            </NeoButton>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-4 gap-6 h-[calc(100vh-8rem)]">
          {/* Sidebar - Transcripts List */}
          <div className="lg:col-span-1 space-y-4">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
              <NeoCard className="p-4">
                <NeoCardHeader className="pb-4">
                  <NeoCardTitle className="text-lg flex items-center gap-2">
                    <Video className="w-5 h-5" />
                    Your Transcripts
                  </NeoCardTitle>
                  <NeoCardDescription>{mockTranscripts.length} videos processed</NeoCardDescription>
                </NeoCardHeader>
              </NeoCard>
            </motion.div>

            <UsageIndicator />

            <div className="space-y-3 max-h-[60vh] overflow-y-auto">
              {mockTranscripts.map((transcript, index) => (
                <motion.div
                  key={transcript.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <NeoCard
                    className={cn(
                      "p-4 cursor-pointer transition-all hover:scale-[1.02]",
                      selectedTranscript?.id === transcript.id && "ring-2 ring-primary",
                    )}
                    onClick={() => startNewChat(transcript)}
                  >
                    <div className="flex gap-3">
                      <img
                        src={transcript.thumbnail || "/placeholder.svg"}
                        alt={transcript.title}
                        className="w-16 h-9 rounded-md object-cover flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-sm line-clamp-2 mb-1">{transcript.title}</h3>
                        <p className="text-xs text-muted-foreground">{transcript.duration}</p>
                        <div className="flex gap-1 mt-2">
                          <NeoButton
                            variant="ghost"
                            size="sm"
                            className="h-6 px-2 text-xs"
                            onClick={(e) => {
                              e.stopPropagation()
                              startNewChat(transcript)
                            }}
                          >
                            <MessageSquare className="w-3 h-3" />
                          </NeoButton>
                          <NeoButton
                            variant="ghost"
                            size="sm"
                            className="h-6 px-2 text-xs"
                            onClick={(e) => {
                              e.stopPropagation()
                              handleDownloadTranscript(transcript)
                            }}
                          >
                            <Download className="w-3 h-3" />
                          </NeoButton>
                        </div>
                      </div>
                    </div>
                  </NeoCard>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Main Chat Area */}
          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="h-full"
            >
              <NeoCard className="h-full flex flex-col">
                {selectedTranscript ? (
                  <>
                    {/* Chat Header */}
                    <NeoCardHeader className="border-b border-border">
                      <div className="flex items-center gap-3">
                        <img
                          src={selectedTranscript.thumbnail || "/placeholder.svg"}
                          alt={selectedTranscript.title}
                          className="w-12 h-7 rounded-md object-cover"
                        />
                        <div className="flex-1">
                          <NeoCardTitle className="text-lg line-clamp-1">{selectedTranscript.title}</NeoCardTitle>
                          <NeoCardDescription>Chat with AI about this video content</NeoCardDescription>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Sparkles className="w-4 h-4" />
                          AI Assistant
                        </div>
                      </div>
                    </NeoCardHeader>

                    {/* Messages Area */}
                    <NeoCardContent className="flex-1 overflow-hidden p-0">
                      <div className="h-full flex flex-col">
                        <div className="flex-1 overflow-y-auto p-4 space-y-4">
                          {messages.map((message) => (
                            <motion.div
                              key={message.id}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.3 }}
                              className={cn("flex gap-3", message.type === "user" ? "justify-end" : "justify-start")}
                            >
                              {message.type === "assistant" && (
                                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 neo-card">
                                  <Bot className="w-4 h-4 text-primary" />
                                </div>
                              )}
                              <div
                                className={cn(
                                  "max-w-[80%] rounded-xl p-3 neo-card",
                                  message.type === "user" ? "bg-primary text-primary-foreground" : "bg-card",
                                )}
                              >
                                <p className="text-sm leading-relaxed">{message.content}</p>
                                <p className="text-xs opacity-70 mt-1">{message.timestamp.toLocaleTimeString()}</p>
                              </div>
                              {message.type === "user" && (
                                <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 neo-card">
                                  <User className="w-4 h-4 text-accent" />
                                </div>
                              )}
                            </motion.div>
                          ))}
                          {isLoading && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3">
                              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 neo-card">
                                <Bot className="w-4 h-4 text-primary" />
                              </div>
                              <div className="bg-card rounded-xl p-3 neo-card">
                                <div className="flex gap-1">
                                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce" />
                                  <div
                                    className="w-2 h-2 bg-primary rounded-full animate-bounce"
                                    style={{ animationDelay: "0.1s" }}
                                  />
                                  <div
                                    className="w-2 h-2 bg-primary rounded-full animate-bounce"
                                    style={{ animationDelay: "0.2s" }}
                                  />
                                </div>
                              </div>
                            </motion.div>
                          )}
                          <div ref={messagesEndRef} />
                        </div>

                        {/* Message Input */}
                        <div className="border-t border-border p-4">
                          <form onSubmit={handleSendMessage} className="flex gap-3">
                            <NeoInput
                              value={inputMessage}
                              onChange={(e) => setInputMessage(e.target.value)}
                              placeholder="Ask about the video content..."
                              className="flex-1"
                              disabled={isLoading || !canChat()}
                            />
                            <NeoButton
                              type="submit"
                              variant="primary"
                              size="icon"
                              disabled={!inputMessage.trim() || isLoading || !canChat()}
                            >
                              <Send className="w-4 h-4" />
                            </NeoButton>
                          </form>
                          {!canChat() && (
                            <p className="text-xs text-destructive mt-2">
                              You've reached your chat limit. Upgrade to continue.
                            </p>
                          )}
                        </div>
                      </div>
                    </NeoCardContent>
                  </>
                ) : (
                  /* Empty State */
                  <NeoCardContent className="flex-1 flex items-center justify-center">
                    <div className="text-center space-y-4">
                      <div className="w-16 h-16 mx-auto bg-primary/10 rounded-2xl flex items-center justify-center neo-card">
                        <MessageSquare className="w-8 h-8 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-heading text-xl font-semibold mb-2">Start a Conversation</h3>
                        <p className="text-muted-foreground mb-4">
                          Select a transcript from the sidebar to start chatting with AI about the video content.
                        </p>
                        <NeoButton
                          variant="primary"
                          onClick={() => mockTranscripts.length > 0 && startNewChat(mockTranscripts[0])}
                        >
                          <MessageSquare className="w-4 h-4" />
                          Start First Chat
                        </NeoButton>
                      </div>
                    </div>
                  </NeoCardContent>
                )}
              </NeoCard>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
