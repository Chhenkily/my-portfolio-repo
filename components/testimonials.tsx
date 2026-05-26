"use client"

import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react"
import { Button } from "@/components/ui/button"

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "CEO, TechStartup",
    avatar: "👩‍💼",
    rating: 5,
    content: "Alex delivered an exceptional product that exceeded our expectations. His attention to detail and technical expertise transformed our vision into reality. The project was completed ahead of schedule and the quality was outstanding.",
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Product Manager, Enterprise Co",
    avatar: "👨‍💻",
    rating: 5,
    content: "Working with Alex was a fantastic experience. His ability to understand complex requirements and translate them into elegant solutions is remarkable. I highly recommend him for any challenging project.",
  },
  {
    id: 3,
    name: "Emily Davis",
    role: "Founder, Design Agency",
    avatar: "👩‍🎨",
    rating: 5,
    content: "Alex's combination of technical skills and design sensibility is rare. He created a stunning website that not only looks beautiful but also performs flawlessly. Our conversion rates increased by 40%!",
  },
  {
    id: 4,
    name: "David Wilson",
    role: "CTO, FinTech Solutions",
    avatar: "👨‍🔬",
    rating: 5,
    content: "Alex is a true professional. His code is clean, well-documented, and maintainable. He was proactive in suggesting improvements and went above and beyond to ensure our security requirements were met.",
  },
  {
    id: 5,
    name: "Lisa Thompson",
    role: "Marketing Director, E-commerce Brand",
    avatar: "👩‍💼",
    rating: 5,
    content: "The e-commerce platform Alex built for us has been a game-changer. Fast loading times, intuitive UX, and seamless integrations. Our online sales have doubled since launch!",
  },
]

export function Testimonials() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(0)

  const nextTestimonial = useCallback(() => {
    setDirection(1)
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }, [])

  const prevTestimonial = () => {
    setDirection(-1)
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  useEffect(() => {
    const interval = setInterval(nextTestimonial, 6000)
    return () => clearInterval(interval)
  }, [nextTestimonial])

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
    }),
  }

  return (
    <section id="testimonials" className="py-20 lg:py-32 bg-secondary/30 relative overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-medium mb-4">What People Say</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-balance">
            Client Testimonials
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Quote icon */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
              <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center">
                <Quote className="h-8 w-8 text-primary-foreground" />
              </div>
            </div>

            {/* Testimonial Card */}
            <div className="relative overflow-hidden">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={currentIndex}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.4 }}
                  className="glass rounded-3xl p-8 md:p-12 pt-14 md:pt-16"
                >
                  <div className="text-center">
                    {/* Rating */}
                    <div className="flex justify-center gap-1 mb-6">
                      {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="h-5 w-5 fill-yellow-400 text-yellow-400"
                        />
                      ))}
                    </div>

                    {/* Content */}
                    <p className="text-lg md:text-xl text-foreground/90 mb-8 leading-relaxed">
                      &quot;{testimonials[currentIndex].content}&quot;
                    </p>

                    {/* Author */}
                    <div className="flex items-center justify-center gap-4">
                      <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center text-3xl">
                        {testimonials[currentIndex].avatar}
                      </div>
                      <div className="text-left">
                        <p className="font-semibold text-lg">
                          {testimonials[currentIndex].name}
                        </p>
                        <p className="text-muted-foreground">
                          {testimonials[currentIndex].role}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation */}
            <div className="flex justify-center items-center gap-4 mt-8">
              <Button
                variant="outline"
                size="icon"
                onClick={prevTestimonial}
                className="rounded-full"
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>

              {/* Dots */}
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setDirection(index > currentIndex ? 1 : -1)
                      setCurrentIndex(index)
                    }}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === currentIndex
                        ? "w-8 bg-primary"
                        : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>

              <Button
                variant="outline"
                size="icon"
                onClick={nextTestimonial}
                className="rounded-full"
              >
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
