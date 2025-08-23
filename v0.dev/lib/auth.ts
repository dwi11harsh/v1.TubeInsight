"use client"

// Mock user database (simulating JSON file storage)
interface User {
  id: string
  email: string
  name: string
  picture: string
  createdAt: string
  plan: "free" | "premium"
  usage: {
    chatsUsed: number
    videosProcessed: number
  }
}

// Mock users storage
const MOCK_USERS_KEY = "tuebinsights_users"
const MOCK_CURRENT_USER_KEY = "tuebinsights_current_user"

export const mockUsers: User[] = [
  {
    id: "1",
    email: "demo@example.com",
    name: "Demo User",
    picture: "/diverse-user-avatars.png",
    createdAt: new Date().toISOString(),
    plan: "free",
    usage: {
      chatsUsed: 2,
      videosProcessed: 8,
    },
  },
]

// Initialize mock storage
if (typeof window !== "undefined") {
  const existingUsers = localStorage.getItem(MOCK_USERS_KEY)
  if (!existingUsers) {
    localStorage.setItem(MOCK_USERS_KEY, JSON.stringify(mockUsers))
  }
}

export const authService = {
  // Simulate Google OAuth login
  async signInWithGoogle(): Promise<User> {
    // Simulate OAuth flow delay
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Mock Google user data
    const mockGoogleUser = {
      id: Math.random().toString(36).substr(2, 9),
      email: `user${Math.floor(Math.random() * 1000)}@gmail.com`,
      name: `User ${Math.floor(Math.random() * 1000)}`,
      picture: `/placeholder.svg?height=40&width=40&query=user avatar ${Math.floor(Math.random() * 10)}`,
      createdAt: new Date().toISOString(),
      plan: "free" as const,
      usage: {
        chatsUsed: 0,
        videosProcessed: 0,
      },
    }

    // Check if user exists
    const users = this.getUsers()
    const existingUser = users.find((u) => u.email === mockGoogleUser.email)

    if (existingUser) {
      this.setCurrentUser(existingUser)
      return existingUser
    }

    // Create new user
    const newUser = { ...mockGoogleUser }
    users.push(newUser)
    this.saveUsers(users)
    this.setCurrentUser(newUser)

    return newUser
  },

  async signOut(): Promise<void> {
    if (typeof window !== "undefined") {
      localStorage.removeItem(MOCK_CURRENT_USER_KEY)
    }
  },

  getCurrentUser(): User | null {
    if (typeof window === "undefined") return null
    const userStr = localStorage.getItem(MOCK_CURRENT_USER_KEY)
    return userStr ? JSON.parse(userStr) : null
  },

  setCurrentUser(user: User): void {
    if (typeof window !== "undefined") {
      localStorage.setItem(MOCK_CURRENT_USER_KEY, JSON.stringify(user))
    }
  },

  getUsers(): User[] {
    if (typeof window === "undefined") return mockUsers
    const usersStr = localStorage.getItem(MOCK_USERS_KEY)
    return usersStr ? JSON.parse(usersStr) : mockUsers
  },

  saveUsers(users: User[]): void {
    if (typeof window !== "undefined") {
      localStorage.setItem(MOCK_USERS_KEY, JSON.stringify(users))
    }
  },

  updateUserUsage(userId: string, usage: Partial<User["usage"]>): void {
    const users = this.getUsers()
    const userIndex = users.findIndex((u) => u.id === userId)

    if (userIndex !== -1) {
      users[userIndex].usage = { ...users[userIndex].usage, ...usage }
      this.saveUsers(users)

      // Update current user if it's the same user
      const currentUser = this.getCurrentUser()
      if (currentUser && currentUser.id === userId) {
        this.setCurrentUser(users[userIndex])
      }
    }
  },

  canProcessMoreVideos(user: User, videoCount: number): boolean {
    if (user.plan === "premium") return true
    return user.usage.videosProcessed + videoCount <= 20
  },

  canChat(user: User): boolean {
    if (user.plan === "premium") return true
    return user.usage.chatsUsed < 5
  },
}
