"use client"

class ApiClient {
  private baseUrl: string

  constructor() {
    this.baseUrl = typeof window !== "undefined" ? window.location.origin : ""
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${this.baseUrl}/api${endpoint}`

    const config: RequestInit = {
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      ...options,
    }

    const response = await fetch(url, config)

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: "Network error" }))
      throw new Error(error.error || `HTTP ${response.status}`)
    }

    return response.json()
  }

  // URL Processing
  async processUrl(url: string, userId: string) {
    return this.request("/process-url", {
      method: "POST",
      body: JSON.stringify({ url, userId }),
    })
  }

  // Chat
  async sendChatMessage(
    message: string,
    transcriptId: string,
    userId: string,
    conversationHistory?: Array<{ role: "user" | "assistant"; content: string }>,
  ) {
    return this.request("/chat", {
      method: "POST",
      body: JSON.stringify({ message, transcriptId, userId, conversationHistory }),
    })
  }

  // Transcripts
  async getTranscripts(userId: string) {
    return this.request(`/transcripts?userId=${userId}`)
  }

  async createTranscript(data: {
    title: string
    videoId: string
    content: string
    duration?: string
    thumbnail?: string
    userId: string
  }) {
    return this.request("/transcripts", {
      method: "POST",
      body: JSON.stringify(data),
    })
  }

  // User
  async getUser(userId: string) {
    return this.request(`/user?userId=${userId}`)
  }

  async updateUserUsage(userId: string, usage: { chatsUsed?: number; videosProcessed?: number }) {
    return this.request("/user", {
      method: "PATCH",
      body: JSON.stringify({ userId, ...usage }),
    })
  }

  // Auth
  async initiateGoogleAuth() {
    return this.request("/auth/google", {
      method: "POST",
      body: JSON.stringify({ action: "login" }),
    })
  }

  async completeGoogleAuth(code: string) {
    return this.request("/auth/google", {
      method: "POST",
      body: JSON.stringify({ action: "callback", code }),
    })
  }

  // Upgrade
  async upgradeToPremium(userId: string, paymentMethodId?: string) {
    return this.request("/upgrade", {
      method: "POST",
      body: JSON.stringify({ userId, plan: "premium", paymentMethodId }),
    })
  }

  // Health
  async getHealth() {
    return this.request("/health")
  }
}

export const apiClient = new ApiClient()
