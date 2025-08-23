import { type NextRequest, NextResponse } from "next/server"

interface Transcript {
  id: string
  title: string
  videoId: string
  content: string
  duration: string
  thumbnail: string
  createdAt: string
  userId: string
}

// Mock transcripts database
const mockTranscripts: Transcript[] = [
  {
    id: "1",
    title: "Introduction to React Hooks",
    videoId: "abc123",
    content: "Welcome to this comprehensive guide on React Hooks...",
    duration: "15:32",
    thumbnail: "/react-hooks-tutorial.png",
    createdAt: new Date("2024-01-15").toISOString(),
    userId: "user1",
  },
  {
    id: "2",
    title: "Advanced TypeScript Patterns",
    videoId: "def456",
    content: "Today we're diving deep into advanced TypeScript patterns...",
    duration: "22:18",
    thumbnail: "/typescript-patterns.png",
    createdAt: new Date("2024-01-14").toISOString(),
    userId: "user1",
  },
]

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get("userId")

    if (!userId) {
      return NextResponse.json({ error: "userId is required" }, { status: 400 })
    }

    // Filter transcripts by user
    const userTranscripts = mockTranscripts.filter((transcript) => transcript.userId === userId)

    return NextResponse.json({
      success: true,
      data: {
        transcripts: userTranscripts,
        total: userTranscripts.length,
      },
    })
  } catch (error) {
    console.error("Error fetching transcripts:", error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to fetch transcripts" },
      { status: 500 },
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { title, videoId, content, duration, thumbnail, userId } = body

    if (!title || !videoId || !content || !userId) {
      return NextResponse.json({ error: "Title, videoId, content, and userId are required" }, { status: 400 })
    }

    const newTranscript: Transcript = {
      id: Date.now().toString(),
      title,
      videoId,
      content,
      duration: duration || "0:00",
      thumbnail: thumbnail || "/placeholder.svg",
      createdAt: new Date().toISOString(),
      userId,
    }

    // In a real app, save to database
    mockTranscripts.push(newTranscript)

    return NextResponse.json({
      success: true,
      data: newTranscript,
    })
  } catch (error) {
    console.error("Error creating transcript:", error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to create transcript" },
      { status: 500 },
    )
  }
}
