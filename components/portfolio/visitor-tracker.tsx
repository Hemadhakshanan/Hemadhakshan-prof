"use client"

import { useEffect, useState } from "react"
import { Users } from "lucide-react"

export function VisitorTracker() {
  const [visitorCount, setVisitorCount] = useState<number | null>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const trackVisitor = async () => {
      try {
        const response = await fetch("/api/visitor", {
          method: "POST",
        })
        const data = await response.json()
        setVisitorCount(data.visitorCount)
        
        // Show the badge after a delay
        setTimeout(() => setIsVisible(true), 2000)
      } catch (error) {
        console.error("Failed to track visitor:", error)
      }
    }

    trackVisitor()
  }, [])

  if (!visitorCount || !isVisible) return null

  return (
    <div className="fixed bottom-4 left-4 z-40 animate-in fade-in slide-in-from-left-4 duration-500">
      <div className="flex items-center gap-2 px-3 py-2 bg-card border border-border rounded-full shadow-lg">
        <div className="p-1 rounded-full bg-neon/10">
          <Users className="size-4 text-neon" />
        </div>
        <span className="text-sm font-mono text-muted-foreground">
          <span className="text-foreground font-semibold">
            {visitorCount.toLocaleString()}
          </span>{" "}
          visitors
        </span>
      </div>
    </div>
  )
}
