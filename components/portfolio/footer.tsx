import { Github, Linkedin, Mail, Heart } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="py-8 px-4 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo & Copyright */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <a
              href="#home"
              className="font-mono text-lg font-bold text-foreground hover:text-neon transition-colors"
            >
              <span className="text-neon">{"<"}</span>
              HD
              <span className="text-neon">{" />"}</span>
            </a>
            <p className="text-sm text-muted-foreground text-center md:text-left">
              {currentYear} Hemadhakshan S. All rights reserved.
            </p>
          </div>

          {/* Built With */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Built with</span>
            <Heart className="size-4 text-neon" />
            <span>using</span>
            <span className="font-mono text-foreground">Next.js</span>
            <span>&</span>
            <span className="font-mono text-foreground">AWS</span>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/hemadhakshan_007"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-secondary hover:bg-neon text-foreground hover:text-background transition-colors"
            >
              <Github className="size-4" />
              <span className="sr-only">GitHub</span>
            </a>
            <a
              href="https://linkedin.com/in/hemadhakshan"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-secondary hover:bg-neon text-foreground hover:text-background transition-colors"
            >
              <Linkedin className="size-4" />
              <span className="sr-only">LinkedIn</span>
            </a>
            <a
              href="mailto:hemadhakshan123@gmail.com"
              className="p-2 rounded-full bg-secondary hover:bg-neon text-foreground hover:text-background transition-colors"
            >
              <Mail className="size-4" />
              <span className="sr-only">Email</span>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="mt-6 pt-6 border-t border-border/50 flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
          <a href="#home" className="hover:text-neon transition-colors">
            Home
          </a>
          <a href="#experience" className="hover:text-neon transition-colors">
            Experience
          </a>
          <a href="#projects" className="hover:text-neon transition-colors">
            Projects
          </a>
          <a href="#certifications" className="hover:text-neon transition-colors">
            Certifications
          </a>
          <a href="#contact" className="hover:text-neon transition-colors">
            Contact
          </a>
        </div>
      </div>
    </footer>
  )
}
