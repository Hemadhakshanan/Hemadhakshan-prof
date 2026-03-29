import { NextResponse } from "next/server"

// In-memory storage for demo purposes
// In production, you would use a database like Supabase, Neon, etc.
const messages: Array<{
  id: string
  name: string
  email: string
  subject: string
  message: string
  createdAt: string
}> = []

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, subject, message } = body

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 }
      )
    }

    // Create new message
    const newMessage = {
      id: crypto.randomUUID(),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      subject: subject.trim(),
      message: message.trim(),
      createdAt: new Date().toISOString(),
    }

    // Store the message
    messages.push(newMessage)

    // Log for demo purposes (in production, you'd save to a database and/or send email)
    console.log("[Contact Form] New message received:", {
      id: newMessage.id,
      name: newMessage.name,
      email: newMessage.email,
      subject: newMessage.subject,
      messagePreview: newMessage.message.substring(0, 100) + "...",
      timestamp: newMessage.createdAt,
    })

    return NextResponse.json(
      {
        success: true,
        message: "Message received successfully",
        id: newMessage.id,
      },
      { status: 201 }
    )
  } catch (error) {
    console.error("[Contact Form] Error processing request:", error)
    return NextResponse.json(
      { error: "Failed to process request" },
      { status: 500 }
    )
  }
}

export async function GET() {
  // Return total message count (for demo purposes)
  return NextResponse.json({
    totalMessages: messages.length,
    latestMessages: messages.slice(-5).map((m) => ({
      id: m.id,
      name: m.name,
      subject: m.subject,
      createdAt: m.createdAt,
    })),
  })
}
