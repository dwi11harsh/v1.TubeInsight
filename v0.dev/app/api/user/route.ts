import { type NextRequest, NextResponse } from "next/server"

interface UpdateUsageRequest {
  userId: string
  chatsUsed?: number
  videosProcessed?: number
}

// Mock user database
const mockUsers = new Map([
  [
    "user1",
    {
      id: "user1",
      email: "demo@example.com",
      name: "Demo User",
      picture: "/placeholder.svg",
      createdAt: new Date().toISOString(),
      plan: "free" as const,
      usage: { chatsUsed: 2, videosProcessed: 8 },
    },
  ],
])

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get("userId")

    if (!userId) {
      return NextResponse.json({ error: "userId is required" }, { status: 400 })
    }

    const user = mockUsers.get(userId)
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      data: user,
    })
  } catch (error) {
    console.error("Error fetching user:", error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to fetch user" },
      { status: 500 },
    )
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body: UpdateUsageRequest = await request.json()
    const { userId, chatsUsed, videosProcessed } = body

    if (!userId) {
      return NextResponse.json({ error: "userId is required" }, { status: 400 })
    }

    const user = mockUsers.get(userId)
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    // Update usage
    if (chatsUsed !== undefined) {
      user.usage.chatsUsed = chatsUsed
    }
    if (videosProcessed !== undefined) {
      user.usage.videosProcessed = videosProcessed
    }

    mockUsers.set(userId, user)

    return NextResponse.json({
      success: true,
      data: user,
    })
  } catch (error) {
    console.error("Error updating user:", error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to update user" },
      { status: 500 },
    )
  }
}
