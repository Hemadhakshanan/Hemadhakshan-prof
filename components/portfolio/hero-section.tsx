"use client"

import { useEffect, useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail, Download, ChevronDown } from "lucide-react"
import Image from "next/image"

const terminalLines = [
  { text: "> initializing portfolio...", delay: 0 },
  { text: "> loading skills: [AWS, Docker, Kubernetes, Python, Java]", delay: 800 },
  { text: "> status: Ready to build amazing things", delay: 1600 },
  { text: "> console.log('Hello World! I am Hemadhakshan S');", delay: 2400 },
]

export function HeroSection() {
  const [visibleLines, setVisibleLines] = useState<number[]>([])
  const [currentLineIndex, setCurrentLineIndex] = useState(0)
  const [typedText, setTypedText] = useState("")
  const [showCursor, setShowCursor] = useState(true)

  const typeText = useCallback((text: string, lineIndex: number) => {
    let charIndex = 0
    setTypedText("")
    
    const typeInterval = setInterval(() => {
      if (charIndex < text.length) {
        setTypedText(text.slice(0, charIndex + 1))
        charIndex++
      } else {
        clearInterval(typeInterval)
        setVisibleLines((prev) => [...prev, lineIndex])
        setCurrentLineIndex((prev) => prev + 1)
      }
    }, 30)

    return () => clearInterval(typeInterval)
  }, [])

  useEffect(() => {
    if (currentLineIndex < terminalLines.length) {
      const line = terminalLines[currentLineIndex]
      const timeout = setTimeout(() => {
        typeText(line.text, currentLineIndex)
      }, line.delay)
      return () => clearTimeout(timeout)
    }
  }, [currentLineIndex, typeText])

  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev)
    }, 530)
    return () => clearInterval(cursorInterval)
  }, [])

  const scrollToExperience = () => {
    const element = document.querySelector("#experience")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section
      id="home"
      className="min-h-screen flex flex-col items-center justify-center px-4 pt-16 relative"
    >
      {/* Background Grid Effect */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none opacity-30" />

      <div className="max-w-4xl w-full space-y-8 text-center relative z-10">
        {/* Terminal Window */}
        <div className="bg-card border border-border rounded-lg shadow-2xl overflow-hidden mx-auto max-w-2xl">
          {/* Terminal Header */}
          <div className="bg-secondary/50 px-4 py-3 flex items-center gap-2 border-b border-border">
            <div className="flex gap-2">
              <div className="size-3 rounded-full bg-destructive/60" />
              <div className="size-3 rounded-full bg-yellow-500/60" />
              <div className="size-3 rounded-full bg-green-500/60" />
            </div>
            <span className="text-xs text-muted-foreground font-mono ml-4">
              hemadhakshan@portfolio:~
            </span>
          </div>
          
          {/* Terminal Content */}
          <div className="p-4 font-mono text-sm text-left space-y-1 min-h-[120px]">
            {terminalLines.map((line, index) => (
              <div key={index} className="text-muted-foreground">
                {visibleLines.includes(index) ? (
                  <span className={index === terminalLines.length - 1 ? "text-neon" : ""}>
                    {line.text}
                  </span>
                ) : currentLineIndex === index ? (
                  <span className={index === terminalLines.length - 1 ? "text-neon" : ""}>
                    {typedText}
                    <span className={`${showCursor ? "opacity-100" : "opacity-0"} text-neon`}>
                      |
                    </span>
                  </span>
                ) : null}
              </div>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-[3s] fill-mode-both">
          {/* Profile Image */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="size-32 sm:size-40 rounded-full overflow-hidden border-4 border-neon/50 shadow-[0_0_30px_rgba(0,200,200,0.3)]">
                <Image
                  src="/images/profile.jpg"
                  alt="Hemadhakshan S"
                  width={160}
                  height={160}
                  className="object-cover object-center w-full h-full"
                  priority
                />
              </div>
              {/* Decorative ring */}
              <div className="absolute inset-0 rounded-full border-2 border-neon/20 animate-pulse" />
            </div>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-balance">
            <span className="text-foreground">Hemadhakshan </span>
            <span className="text-neon">S</span>
          </h1>
          
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed text-balance">
            Electronics & Communication Engineering Student specializing in{" "}
            <span className="text-neon font-medium">Cloud Technologies</span>,{" "}
            <span className="text-neon font-medium">DevOps</span>, and{" "}
            <span className="text-neon font-medium">Full-Stack Development</span>
          </p>

          <p className="text-sm text-muted-foreground font-mono">
            KPR Institute of Engineering and Technology, Coimbatore
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Button size="lg" className="bg-neon text-background hover:bg-neon/90" asChild>
              <a href="/resume.pdf" download>
                <Download className="mr-2 size-4" />
                Download Resume
              </a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="#contact">
                <Mail className="mr-2 size-4" />
                Get in Touch
              </a>
            </Button>
          </div>

          {/* Social Links */}
          <div className="flex items-center justify-center gap-4 pt-4">
            <a
              href="https://github.com/hemadhakshan_007"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-secondary hover:bg-secondary/80 text-foreground hover:text-neon transition-colors"
            >
              <Github className="size-5" />
              <span className="sr-only">GitHub</span>
            </a>
            <a
              href="https://linkedin.com/in/hemadhakshan"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-secondary hover:bg-secondary/80 text-foreground hover:text-neon transition-colors"
            >
              <Linkedin className="size-5" />
              <span className="sr-only">LinkedIn</span>
            </a>
            <a
              href="mailto:hemadhakshan123@gmail.com"
              className="p-3 rounded-full bg-secondary hover:bg-secondary/80 text-foreground hover:text-neon transition-colors"
            >
              <Mail className="size-5" />
              <span className="sr-only">Email</span>
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={scrollToExperience}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-muted-foreground hover:text-neon transition-colors"
      >
        <ChevronDown className="size-8" />
        <span className="sr-only">Scroll down</span>
      </button>
    </section>
  )
}
