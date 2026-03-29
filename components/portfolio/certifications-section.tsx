"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Award, Cloud, Terminal, Users, Settings } from "lucide-react"

const certifications = [
  {
    title: "AWS Cloud Practitioner Essentials",
    issuer: "Amazon Web Services",
    date: "Aug 2025",
    icon: Cloud,
    color: "text-orange-500 bg-orange-500/10",
    category: "Cloud",
  },
  {
    title: "AWS Cloud Technical Essentials",
    issuer: "Amazon Web Services",
    date: "Jan 2026",
    icon: Cloud,
    color: "text-orange-500 bg-orange-500/10",
    category: "Cloud",
  },
  {
    title: "CISCO NDG: Linux Unhatched",
    issuer: "Cisco Networking Academy",
    date: "Completed",
    icon: Terminal,
    color: "text-blue-500 bg-blue-500/10",
    category: "Systems",
  },
  {
    title: "HUBSPOT CRM Certification",
    issuer: "HubSpot Academy",
    date: "March 2026",
    icon: Users,
    color: "text-orange-600 bg-orange-600/10",
    category: "Business",
  },
  {
    title: "Salesforce Administrator Essentials",
    issuer: "Salesforce",
    date: "March 2026",
    icon: Settings,
    color: "text-blue-400 bg-blue-400/10",
    category: "Business",
  },
]

export function CertificationsSection() {
  return (
    <section id="certifications" className="py-20 px-4">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="text-center space-y-4">
          <h2 className="text-3xl sm:text-4xl font-bold font-mono">
            <span className="text-neon">{"<"}</span>
            Certifications
            <span className="text-neon">{" />"}</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Professional certifications validating my technical expertise
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => {
            const Icon = cert.icon
            return (
              <Card
                key={index}
                className="group relative overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              >
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-neon/10 to-transparent rounded-bl-full" />
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-lg ${cert.color}`}>
                      <Icon className="size-6" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-foreground leading-tight">
                        {cert.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {cert.issuer}
                      </p>
                      <div className="flex items-center gap-2 mt-3">
                        <Badge variant="outline" className="text-xs font-mono">
                          {cert.date}
                        </Badge>
                        <Badge
                          className="text-xs bg-neon/10 text-neon border-neon/20"
                        >
                          {cert.category}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-neon/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </Card>
            )
          })}
        </div>

        {/* Certification Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Cloud Certs", value: "2", icon: Cloud },
            { label: "Total Certs", value: "5", icon: Award },
            { label: "Business Tools", value: "2", icon: Users },
            { label: "Systems", value: "1", icon: Terminal },
          ].map((stat, index) => {
            const Icon = stat.icon
            return (
              <Card key={index} className="text-center">
                <CardContent className="pt-6">
                  <Icon className="size-8 mx-auto text-neon mb-2" />
                  <p className="text-3xl font-bold font-mono text-foreground">
                    {stat.value}
                  </p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
