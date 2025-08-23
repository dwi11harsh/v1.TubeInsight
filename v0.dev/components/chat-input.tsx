"use client"

import type * as React from "react"
import { Send, Paperclip } from "lucide-react"
import { NeoButton } from "@/components/ui/neo-button"
import { NeoInput } from "@/components/ui/neo-input"

interface ChatInputProps {
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
  disabled?: boolean
  placeholder?: string
}

export function ChatInput({ value, onChange, onSubmit, disabled, placeholder }: ChatInputProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (value.trim() && !disabled) {
      onSubmit()
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-3 items-end">
      <div className="flex-1 relative">
        <NeoInput
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder || "Type your message..."}
          disabled={disabled}
          className="pr-10"
        />
        <NeoButton
          type="button"
          variant="ghost"
          size="icon"
          className="absolute right-2 top-1/2 transform -translate-y-1/2 h-6 w-6"
          disabled={disabled}
        >
          <Paperclip className="w-3 h-3" />
        </NeoButton>
      </div>

      <NeoButton
        type="submit"
        variant="primary"
        size="icon"
        disabled={!value.trim() || disabled}
        className="flex-shrink-0"
      >
        <Send className="w-4 h-4" />
      </NeoButton>
    </form>
  )
}
