"use client"

import { useState, useCallback } from "react"
import { apiClient } from "@/lib/api-client"

interface ApiState<T> {
  data: T | null
  loading: boolean
  error: string | null
}

export function useApi<T>() {
  const [state, setState] = useState<ApiState<T>>({
    data: null,
    loading: false,
    error: null,
  })

  const execute = useCallback(async (apiCall: () => Promise<any>) => {
    setState({ data: null, loading: true, error: null })

    try {
      const result = await apiCall()
      setState({ data: result.data, loading: false, error: null })
      return result.data
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "An error occurred"
      setState({ data: null, loading: false, error: errorMessage })
      throw error
    }
  }, [])

  const reset = useCallback(() => {
    setState({ data: null, loading: false, error: null })
  }, [])

  return {
    ...state,
    execute,
    reset,
  }
}

// Specific API hooks
export function useProcessUrl() {
  const api = useApi()

  const processUrl = useCallback(
    async (url: string, userId: string) => {
      return api.execute(() => apiClient.processUrl(url, userId))
    },
    [api],
  )

  return { ...api, processUrl }
}

export function useChat() {
  const api = useApi()

  const sendMessage = useCallback(
    async (
      message: string,
      transcriptId: string,
      userId: string,
      history?: Array<{ role: "user" | "assistant"; content: string }>,
    ) => {
      return api.execute(() => apiClient.sendChatMessage(message, transcriptId, userId, history))
    },
    [api],
  )

  return { ...api, sendMessage }
}

export function useTranscripts() {
  const api = useApi()

  const getTranscripts = useCallback(
    async (userId: string) => {
      return api.execute(() => apiClient.getTranscripts(userId))
    },
    [api],
  )

  const createTranscript = useCallback(
    async (data: any) => {
      return api.execute(() => apiClient.createTranscript(data))
    },
    [api],
  )

  return { ...api, getTranscripts, createTranscript }
}
