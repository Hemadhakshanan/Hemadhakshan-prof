"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Briefcase, GraduationCap } from "lucide-react"
import { cn } from "@/lib/utils"

const experiences = [
  {
    type: "work",
    title: "Software Intern",
    company: "Apophis Solutions",
    period: "Jun 2025 - Jul 2025",
    description: [
      "Developed full stack web modules using HTML, CSS, JavaScript, and Java",
      "Implemented backend logic and REST API integration",
      "Participated in Agile sprint planning, peer code reviews, and debugging sessions",
    ],
    tags: ["HTML", "CSS", "JavaScript", "Java", "REST API", "Agile"],
  },
  {
    type: "work",
    title: "Hardware Intern",
    company: "Lead Automation and Feeding Technology",
    period: "Jan 2025",
    description: [
      "Assisted in setup, testing, and diagnostics of industrial automation systems",
      "Gained exposure to control logic, workflow documentation, and troubleshooting",
    ],
    tags: ["Industrial Automation", "Control Logic", "Diagnostics"],
  },
  {
    type: "education",
    title: "B.E. Electronics and Communication Engineering",
    company: "KPR Institute of Engineering and Technology",
    period: "Expected May 2027",
    description: ["GPA: 7.67/10", "Coimbatore, Tamil Nadu"],
    tags: ["ECE", "Engineering", "Cloud Computing"],
  },
]

const skills = [
  { name: "AWS (S3, ECS, ECR, CloudFront)", level: 85 },
  { name: "Docker & Kubernetes", level: 80 },
  { name: "HTML/CSS/JavaScript", level: 90 },
  { name: "Python", level: 70 },
  { name: "Java", level: 75 },
  { name: "Git/GitHub", level: 85 },
  { name: "CI/CD Pipelines", level: 75 },
  { name: "MongoDB Atlas", level: 65 },
]

function AnimatedSkillBar({ name, level }: { name: string; level: number }) {
  const [width, setWidth] = useState(0)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setWidth(level), 200)
        }
      },
      { threshold: 0.1 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [level])

  return (
    <div ref={ref} className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="font-mono text-foreground">{name}</span>
        <span className="text-muted-foreground">{level}%</span>
      </div>
      <div className="h-2 bg-secondary rounded-full overflow-hidden">
        <div
          className="h-full bg-neon rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  )
}

export function ExperienceSection() {
  return (
    <section id="experience" className="py-20 px-4">
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="text-center space-y-4">
          <h2 className="text-3xl sm:text-4xl font-bold font-mono">
            <span className="text-neon">{"<"}</span>
            Experience
            <span className="text-neon">{" />"}</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            My professional journey and educational background
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Timeline */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold font-mono text-foreground flex items-center gap-2">
              <Briefcase className="size-5 text-neon" />
              Work & Education
            </h3>
            <div className="space-y-6">
              {experiences.map((exp, index) => (
                <Card
                  key={index}
                  className={cn(
                    "relative border-l-4 transition-all hover:shadow-lg",
                    exp.type === "education"
                      ? "border-l-neon/50"
                      : "border-l-neon"
                  )}
                >
                  <CardHeader className="pb-2">
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-1">
                        <CardTitle className="text-lg font-semibold">
                          {exp.title}
                        </CardTitle>
                        <CardDescription className="text-neon font-medium">
                          {exp.company}
                        </CardDescription>
                      </div>
                      <Badge variant="outline" className="shrink-0">
                        {exp.type === "education" ? (
                          <GraduationCap className="size-3 mr-1" />
                        ) : (
                          <Briefcase className="size-3 mr-1" />
                        )}
                        {exp.period}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      {exp.description.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-neon mt-1.5">-</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {exp.tags.map((tag) => (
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
              ))}
            </div>
          </div>

          {/* Skills */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold font-mono text-foreground flex items-center gap-2">
              <span className="text-neon">{"{ }"}</span>
              Technical Skills
            </h3>
            <Card>
              <CardContent className="pt-6 space-y-6">
                {skills.map((skill) => (
                  <AnimatedSkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                  />
                ))}
              </CardContent>
            </Card>

            {/* Soft Skills Tags */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-mono">
                  Additional Skills
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">
                    Sales & Marketing
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {["CRM", "Market Research", "Digital Marketing", "Lead Generation"].map(
                      (skill) => (
                        <Badge key={skill} variant="outline" className="font-mono text-xs">
                          {skill}
                        </Badge>
                      )
                    )}
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-2">
                    Business & Analytical
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {["Data Analysis", "Problem Solving", "Strategic Thinking", "Negotiation"].map(
                      (skill) => (
                        <Badge key={skill} variant="outline" className="font-mono text-xs">
                          {skill}
                        </Badge>
                      )
                    )}
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Languages</p>
                  <div className="flex flex-wrap gap-2">
                    {["English", "Tamil", "Kannada"].map((lang) => (
                      <Badge key={lang} className="bg-neon/10 text-neon border-neon/20 font-mono text-xs">
                        {lang}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
