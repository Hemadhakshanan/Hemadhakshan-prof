"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github, Cloud, Container, Database, Cpu } from "lucide-react"

const projects = [
  {
    title: "Weather Monitoring System using ML",
    description:
      "Built ML model for predicting temperature and humidity trends with data preprocessing and model tuning using Python.",
    tags: ["Python", "Machine Learning", "Data Science", "NumPy", "Pandas"],
    icon: Cpu,
    color: "text-green-500",
    github: "#",
    demo: "#",
  },
  {
    title: "Cloud-Hosted Calculator App",
    description:
      "Containerized calculator app with Docker, pushed image to Amazon ECR. Deployed on AWS ECS Fargate with CloudWatch monitoring and CI/CD automation.",
    tags: ["Docker", "AWS ECS", "ECR", "CloudWatch", "CI/CD", "Fargate"],
    icon: Container,
    color: "text-blue-500",
    github: "#",
    demo: "#",
  },
  {
    title: "Static Website Hosting on AWS S3 + CloudFront",
    description:
      "Deployed a static calculator app on AWS S3 with CloudFront for global delivery. Configured HTTPS, caching, and custom domain.",
    tags: ["AWS S3", "CloudFront", "HTTPS", "CDN", "Static Hosting"],
    icon: Cloud,
    color: "text-orange-500",
    github: "#",
    demo: "#",
  },
]

const achievements = [
  {
    title: "Paper Published",
    description:
      '"Optimizing Array Multiplier Architecture: Methods, Metrics and Comparisons" at ICAUC 2026',
    icon: Database,
  },
  {
    title: "Hackathon Participant",
    description: "DecodeX 2025 at BMSITM Bangalore",
    icon: Cpu,
  },
]

const leadership = [
  {
    role: "Vertical Head - Innovation",
    organization: "YI-YUVA Club",
    description: "Organized activities encouraging entrepreneurial thinking",
  },
  {
    role: "Member",
    organization: "Rotaract Club",
    description: "Organized activities strengthening team engagement",
  },
  {
    role: "Office Bearer",
    organization: "IETE Students Forum",
    description: "Coordinated technical events and workshops",
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 px-4 bg-secondary/30">
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="text-center space-y-4">
          <h2 className="text-3xl sm:text-4xl font-bold font-mono">
            <span className="text-neon">{"<"}</span>
            Projects
            <span className="text-neon">{" />"}</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Hands-on projects showcasing my cloud and development expertise
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => {
            const Icon = project.icon
            return (
              <Card
                key={index}
                className="group relative overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-neon/5 hover:-translate-y-1 border-border hover:border-neon/50"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-neon/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div
                      className={`p-3 rounded-lg bg-secondary ${project.color}`}
                    >
                      <Icon className="size-6" />
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                        asChild
                      >
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <Github className="size-4" />
                          <span className="sr-only">View source</span>
                        </a>
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                        asChild
                      >
                        <a href={project.demo} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="size-4" />
                          <span className="sr-only">View demo</span>
                        </a>
                      </Button>
                    </div>
                  </div>
                  <CardTitle className="text-lg mt-4">{project.title}</CardTitle>
                  <CardDescription className="line-clamp-3">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="text-xs font-mono"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Achievements & Leadership */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Achievements */}
          <Card>
            <CardHeader>
              <CardTitle className="font-mono text-xl">
                <span className="text-neon">{"// "}</span>
                Achievements
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {achievements.map((item, index) => {
                const Icon = item.icon
                return (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                  >
                    <div className="p-2 rounded-lg bg-neon/10 text-neon">
                      <Icon className="size-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">
                        {item.title}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </CardContent>
          </Card>

          {/* Leadership */}
          <Card>
            <CardHeader>
              <CardTitle className="font-mono text-xl">
                <span className="text-neon">{"// "}</span>
                Leadership
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {leadership.map((item, index) => (
                <div
                  key={index}
                  className="p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors border-l-2 border-neon"
                >
                  <h4 className="font-semibold text-foreground">{item.role}</h4>
                  <p className="text-sm text-neon font-medium">
                    {item.organization}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    {item.description}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
