"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Building2, Calendar, MapPin, ExternalLink } from "lucide-react"
import { Badge } from "@/components/ui/badge"

const experiences = [
  {
    title: "Senior Full Stack Developer",
    company: "TechCorp Inc.",
    location: "San Francisco, CA",
    period: "2022 - Present",
    description: "Leading the development of cloud-native applications, mentoring junior developers, and architecting scalable solutions for enterprise clients.",
    achievements: [
      "Reduced deployment time by 60% through CI/CD optimization",
      "Led a team of 5 developers on a $2M client project",
      "Implemented microservices architecture serving 1M+ users",
    ],
    technologies: ["React", "Node.js", "AWS", "Kubernetes", "PostgreSQL"],
    type: "work",
  },
  {
    title: "Full Stack Developer",
    company: "StartupXYZ",
    location: "Remote",
    period: "2020 - 2022",
    description: "Built and maintained multiple web applications from scratch, working closely with product and design teams to deliver user-centric solutions.",
    achievements: [
      "Developed MVP that secured $5M in funding",
      "Built real-time collaboration features using WebSockets",
      "Improved application performance by 40%",
    ],
    technologies: ["Vue.js", "Python", "Django", "Redis", "Docker"],
    type: "work",
  },
  {
    title: "Frontend Developer",
    company: "Digital Agency Pro",
    location: "New York, NY",
    period: "2019 - 2020",
    description: "Created responsive, accessible websites and web applications for diverse clients across various industries.",
    achievements: [
      "Delivered 20+ client projects on time and budget",
      "Established component library reducing dev time by 30%",
      "Won Best Design award at company hackathon",
    ],
    technologies: ["React", "TypeScript", "SCSS", "GraphQL"],
    type: "work",
  },
  {
    title: "AWS Certified Solutions Architect",
    company: "Amazon Web Services",
    period: "2023",
    description: "Professional certification demonstrating expertise in designing distributed systems on AWS.",
    type: "certification",
  },
  {
    title: "Google UX Design Professional Certificate",
    company: "Google",
    period: "2021",
    description: "Comprehensive certification covering the UX design process from research to high-fidelity prototypes.",
    type: "certification",
  },
]

export function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="experience" className="py-20 lg:py-32 bg-secondary/30 relative overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-medium mb-4">My Journey</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-balance">
            Experience & Certifications
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative mb-8 md:mb-12 ${
                index % 2 === 0 ? "md:pr-[50%] md:text-right" : "md:pl-[50%] md:ml-auto"
              }`}
            >
              {/* Timeline dot */}
              <div
                className={`absolute top-0 w-4 h-4 rounded-full bg-primary border-4 border-background ${
                  index % 2 === 0
                    ? "left-[-8px] md:left-auto md:right-[-8px]"
                    : "left-[-8px] md:left-[-8px]"
                } md:left-1/2 md:-translate-x-1/2`}
              />

              <div
                className={`ml-6 md:ml-0 ${
                  index % 2 === 0 ? "md:mr-8" : "md:ml-8"
                }`}
              >
                <div className="bg-card rounded-2xl p-6 border border-border hover:border-primary/50 transition-colors">
                  <div className={`flex items-start gap-4 ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}>
                    <div
                      className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center ${
                        exp.type === "certification"
                          ? "bg-accent/20 text-accent"
                          : "bg-primary/20 text-primary"
                      }`}
                    >
                      <Building2 className="h-6 w-6" />
                    </div>
                    <div className={`flex-1 ${index % 2 === 0 ? "md:text-right" : ""}`}>
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <Badge variant={exp.type === "certification" ? "outline" : "default"}>
                          {exp.type === "certification" ? "Certification" : "Work"}
                        </Badge>
                        <span className="text-sm text-muted-foreground flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {exp.period}
                        </span>
                      </div>
                      <h3 className="text-xl font-semibold mb-1">{exp.title}</h3>
                      <p className="text-primary font-medium mb-2 flex items-center gap-1">
                        {exp.company}
                        <ExternalLink className="h-3 w-3" />
                      </p>
                      {exp.location && (
                        <p className="text-sm text-muted-foreground flex items-center gap-1 mb-3">
                          <MapPin className="h-3 w-3" />
                          {exp.location}
                        </p>
                      )}
                      <p className="text-muted-foreground text-sm mb-4">
                        {exp.description}
                      </p>
                      {exp.achievements && (
                        <ul className={`text-sm space-y-1 mb-4 ${index % 2 === 0 ? "md:text-right" : ""}`}>
                          {exp.achievements.map((achievement, i) => (
                            <li key={i} className="text-muted-foreground">
                              • {achievement}
                            </li>
                          ))}
                        </ul>
                      )}
                      {exp.technologies && (
                        <div className={`flex flex-wrap gap-2 ${index % 2 === 0 ? "md:justify-end" : ""}`}>
                          {exp.technologies.map((tech) => (
                            <Badge key={tech} variant="secondary" className="text-xs">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
