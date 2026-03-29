import { NextResponse } from "next/server"

// In-memory visitor counter (resets on server restart)
// In production, use a database or Redis for persistence
let visitorCount = 1000 // Starting with a base number

const visitors = new Map<string, { lastVisit: string; visits: number }>()

export async function POST(request: Request) {
  try {
    // Get visitor identifier from headers
    const forwarded = request.headers.get("x-forwarded-for")
    const ip = forwarded ? forwarded.split(",")[0] : "unknown"
    const userAgent = request.headers.get("user-agent") || "unknown"
    
    // Create a simple visitor ID based on IP and user agent
    const visitorId = Buffer.from(`${ip}-${userAgent}`).toString("base64").substring(0, 32)
    
    const now = new Date().toISOString()
    const existingVisitor = visitors.get(visitorId)
    
    if (!existingVisitor) {
      // New visitor
      visitorCount++
      visitors.set(visitorId, { lastVisit: now, visits: 1 })
      
      console.log("[Visitor] New visitor:", {
        visitorId: visitorId.substring(0, 8) + "...",
        totalVisitors: visitorCount,
      })
    } else {
      // Returning visitor - update their visit count
      visitors.set(visitorId, {
        lastVisit: now,
        visits: existingVisitor.visits + 1,
      })
    }

    return NextResponse.json({
      visitorCount,
      isNewVisitor: !existingVisitor,
    })
  } catch (error) {
    console.error("[Visitor] Error tracking visitor:", error)
    return NextResponse.json({ visitorCount }, { status: 200 })
  }
}

export async function GET() {
  return NextResponse.json({
    visitorCount,
    uniqueVisitors: visitors.size,
  })
}
