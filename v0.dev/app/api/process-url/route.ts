import { type NextRequest, NextResponse } from "next/server"

interface ProcessUrlRequest {
  url: string
  userId: string
}

interface VideoInfo {
  id: string
  title: string
  duration: string
  thumbnail: string
}

// Mock function to extract video ID from YouTube URL
function extractVideoInfo(url: string): { type: "video" | "playlist" | "channel"; id: string } {
  if (url.includes("watch?v=")) {
    const videoId = url.split("watch?v=")[1]?.split("&")[0]
    return { type: "video", id: videoId || "" }
  } else if (url.includes("playlist?list=")) {
    const playlistId = url.split("playlist?list=")[1]?.split("&")[0]
    return { type: "playlist", id: playlistId || "" }
  } else if (url.includes("@") || url.includes("/c/") || url.includes("/channel/")) {
    const channelId = url.split("/").pop() || ""
    return { type: "channel", id: channelId }
  }
  throw new Error("Invalid YouTube URL")
}

// Mock function to get video information
async function getVideoInfo(videoId: string): Promise<VideoInfo> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000))

  return {
    id: videoId,
    title: `Video ${videoId.slice(0, 8)} - Mock Title`,
    duration: `${Math.floor(Math.random() * 20) + 5}:${Math.floor(Math.random() * 60)
      .toString()
      .padStart(2, "0")}`,
    thumbnail: `/placeholder.svg?height=180&width=320&query=youtube video thumbnail ${videoId}`,
  }
}

// Mock function to get playlist videos
async function getPlaylistVideos(playlistId: string): Promise<VideoInfo[]> {
  await new Promise((resolve) => setTimeout(resolve, 1500))

  const videoCount = Math.floor(Math.random() * 10) + 3
  const videos: VideoInfo[] = []

  for (let i = 0; i < videoCount; i++) {
    videos.push({
      id: `${playlistId}_video_${i}`,
      title: `Playlist Video ${i + 1} - Advanced Tutorial`,
      duration: `${Math.floor(Math.random() * 25) + 5}:${Math.floor(Math.random() * 60)
        .toString()
        .padStart(2, "0")}`,
      thumbnail: `/placeholder.svg?height=180&width=320&query=playlist video ${i + 1}`,
    })
  }

  return videos
}

// Mock function to get channel videos
async function getChannelVideos(channelId: string): Promise<VideoInfo[]> {
  await new Promise((resolve) => setTimeout(resolve, 2000))

  const videoCount = Math.floor(Math.random() * 15) + 5
  const videos: VideoInfo[] = []

  for (let i = 0; i < videoCount; i++) {
    videos.push({
      id: `${channelId}_video_${i}`,
      title: `Channel Video ${i + 1} - Latest Upload`,
      duration: `${Math.floor(Math.random() * 30) + 8}:${Math.floor(Math.random() * 60)
        .toString()
        .padStart(2, "0")}`,
      thumbnail: `/placeholder.svg?height=180&width=320&query=channel video ${i + 1}`,
    })
  }

  return videos
}

// Mock function to extract transcript
async function extractTranscript(videoId: string): Promise<string> {
  await new Promise((resolve) => setTimeout(resolve, 800))

  return `This is a mock transcript for video ${videoId}. In this video, we discuss various topics related to the content. The speaker explains key concepts and provides examples throughout the presentation. This transcript would normally contain the actual spoken content from the YouTube video, but for demonstration purposes, we're using this placeholder text.`
}

export async function POST(request: NextRequest) {
  try {
    const body: ProcessUrlRequest = await request.json()
    const { url, userId } = body

    if (!url || !userId) {
      return NextResponse.json({ error: "URL and userId are required" }, { status: 400 })
    }

    // Extract video information from URL
    const { type, id } = extractVideoInfo(url)

    let videos: VideoInfo[] = []
    let transcripts: Array<{ videoId: string; title: string; content: string }> = []

    if (type === "video") {
      const video = await getVideoInfo(id)
      videos = [video]
      const transcript = await extractTranscript(video.id)
      transcripts = [{ videoId: video.id, title: video.title, content: transcript }]
    } else if (type === "playlist") {
      videos = await getPlaylistVideos(id)
      // Process transcripts for all videos
      for (const video of videos) {
        const transcript = await extractTranscript(video.id)
        transcripts.push({ videoId: video.id, title: video.title, content: transcript })
      }
    } else if (type === "channel") {
      videos = await getChannelVideos(id)
      // Process transcripts for all videos
      for (const video of videos) {
        const transcript = await extractTranscript(video.id)
        transcripts.push({ videoId: video.id, title: video.title, content: transcript })
      }
    }

    return NextResponse.json({
      success: true,
      data: {
        type,
        videoCount: videos.length,
        videos,
        transcripts,
      },
    })
  } catch (error) {
    console.error("Error processing URL:", error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to process URL" },
      { status: 500 },
    )
  }
}
