"use client"
import { motion } from "framer-motion"
import { Download, MessageSquare, Clock, Calendar } from "lucide-react"
import { NeoButton } from "@/components/ui/neo-button"
import { NeoCard, NeoCardContent, NeoCardHeader, NeoCardTitle } from "@/components/ui/neo-card"

interface TranscriptCardProps {
  transcript: {
    id: string
    title: string
    videoId: string
    content: string
    duration: string
    thumbnail: string
    createdAt: Date
  }
  onChat: () => void
  onDownload: () => void
  isSelected?: boolean
}

export function TranscriptCard({ transcript, onChat, onDownload, isSelected }: TranscriptCardProps) {
  return (
    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} transition={{ duration: 0.2 }}>
      <NeoCard
        className={`cursor-pointer transition-all ${isSelected ? "ring-2 ring-primary shadow-lg" : ""}`}
        onClick={onChat}
      >
        <NeoCardHeader className="p-4">
          <div className="flex gap-3">
            <img
              src={transcript.thumbnail || "/placeholder.svg"}
              alt={transcript.title}
              className="w-20 h-11 rounded-md object-cover flex-shrink-0"
            />
            <div className="flex-1 min-w-0">
              <NeoCardTitle className="text-sm line-clamp-2 mb-2">{transcript.title}</NeoCardTitle>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {transcript.duration}
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {transcript.createdAt.toLocaleDateString()}
                </div>
              </div>
            </div>
          </div>
        </NeoCardHeader>

        <NeoCardContent className="p-4 pt-0">
          <div className="flex gap-2">
            <NeoButton
              variant="primary"
              size="sm"
              className="flex-1"
              onClick={(e) => {
                e.stopPropagation()
                onChat()
              }}
            >
              <MessageSquare className="w-3 h-3" />
              Chat
            </NeoButton>
            <NeoButton
              variant="secondary"
              size="sm"
              className="flex-1"
              onClick={(e) => {
                e.stopPropagation()
                onDownload()
              }}
            >
              <Download className="w-3 h-3" />
              Download
            </NeoButton>
          </div>
        </NeoCardContent>
      </NeoCard>
    </motion.div>
  )
}
