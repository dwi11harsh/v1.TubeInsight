"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Bot, User, Copy, Check } from "lucide-react"
import { NeoButton } from "@/components/ui/neo-button"
import { cn } from "@/lib/utils"

interface ChatMessageProps {
  message: {
    id: string
    type: "user" | "assistant"
    content: string
    timestamp: Date
  }
}

export function ChatMessage({ message }: ChatMessageProps) {
  const [copied, setCopied] = React.useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(message.content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={cn("flex gap-3 group", message.type === "user" ? "justify-end" : "justify-start")}
    >
      {message.type === "assistant" && (
        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 neo-card">
          <Bot className="w-4 h-4 text-primary" />
        </div>
      )}

      <div className="flex flex-col max-w-[80%]">
        <div
          className={cn(
            "rounded-xl p-3 neo-card relative",
            message.type === "user" ? "bg-primary text-primary-foreground" : "bg-card",
          )}
        >
          <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>

          {message.type === "assistant" && (
            <NeoButton
              variant="ghost"
              size="icon"
              className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity h-6 w-6"
              onClick={handleCopy}
            >
              {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
            </NeoButton>
          )}
        </div>

        <p className="text-xs text-muted-foreground mt-1 px-3">{message.timestamp.toLocaleTimeString()}</p>
      </div>

      {message.type === "user" && (
        <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 neo-card">
          <User className="w-4 h-4 text-accent" />
        </div>
      )}
    </motion.div>
  )
}
