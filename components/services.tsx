"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Globe, Smartphone, Palette, Server, Database, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const services = [
  {
    icon: Globe,
    title: "Web Development",
    description: "Building fast, responsive, and SEO-optimized websites and web applications using modern technologies like React, Next.js, and Vue.js.",
    features: ["Custom Web Applications", "E-commerce Solutions", "Progressive Web Apps", "Performance Optimization"],
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description: "Creating cross-platform mobile applications that deliver native-like experiences on iOS and Android devices.",
    features: ["React Native Apps", "Flutter Development", "App Store Deployment", "Push Notifications"],
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Designing intuitive, accessible, and visually stunning user interfaces that prioritize user experience and engagement.",
    features: ["User Research", "Wireframing & Prototyping", "Design Systems", "Usability Testing"],
  },
  {
    icon: Server,
    title: "API Development",
    description: "Building robust, scalable, and secure APIs that power your applications with efficient data management.",
    features: ["RESTful APIs", "GraphQL", "Authentication & Security", "API Documentation"],
  },
  {
    icon: Database,
    title: "Database Design",
    description: "Designing and optimizing database architectures for performance, scalability, and data integrity.",
    features: ["Schema Design", "Query Optimization", "Data Migration", "Backup Solutions"],
  },
  {
    icon: Zap,
    title: "DevOps & Deployment",
    description: "Setting up continuous integration, deployment pipelines, and cloud infrastructure for seamless delivery.",
    features: ["CI/CD Pipelines", "Cloud Hosting", "Container Orchestration", "Monitoring & Logging"],
  },
]

export function Services() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="services" className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-tr from-primary/5 to-transparent" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-medium mb-4">What I Offer</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-balance">
            My Services
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group relative bg-card rounded-2xl p-6 border border-border hover:border-primary/50 transition-all duration-300"
            >
              {/* Hover gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
              
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="h-7 w-7 text-primary" />
                </div>

                <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>

                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {service.description}
                </p>

                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-muted-foreground mb-4">
            Have a project in mind? Let&apos;s discuss how I can help.
          </p>
          <Button size="lg" asChild>
            <Link href="#contact">Get a Quote</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
