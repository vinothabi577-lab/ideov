"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useEffect, useRef } from "react"

export function SolutionsSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible")
          }
        })
      },
      { threshold: 0.1 }
    )

    const elements = sectionRef.current?.querySelectorAll(".fade-up")
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const solutions = [
    "360-degree digital marketing solutions",
    "Data-driven SEO strategies",
    "Engaging social media campaigns",
    "High-converting paid advertising",
    "Premium brand identity design"
  ]

  return (
    <section ref={sectionRef} className="py-24 bg-white relative">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Image with decoration */}
          <div className="relative fade-up">
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-gold/10 rounded-full blur-2xl" />
            <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-gold/20 rounded-full blur-3xl" />
            
            <div className="relative">
              {/* Decorative frame */}
              <div className="absolute -inset-4 border-2 border-gold/30 rounded-2xl -rotate-2" />
              <div className="absolute -inset-4 border-2 border-gold/20 rounded-2xl rotate-2" />
              
              <Image
                src="/images/team-meeting.jpg"
                alt="Digital Marketing Team"
                width={600}
                height={500}
                className="relative rounded-xl w-full h-auto object-cover shadow-lg"
              />

              {/* Floating badge */}
              <div className="absolute -bottom-6 -right-6 bg-gold text-white rounded-xl p-5 shadow-xl">
                <p className="text-4xl font-bold">10+</p>
                <p className="text-sm opacity-90">Years Experience</p>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="space-y-8">
            <div className="fade-up inline-flex items-center gap-2 bg-gold/10 border border-gold/30 rounded-full px-4 py-2">
              <span className="w-2 h-2 bg-gold rounded-full" />
              <span className="text-sm font-medium text-foreground">Comprehensive Solutions</span>
            </div>

            <h2 className="fade-up text-3xl md:text-4xl lg:text-5xl font-serif font-bold leading-tight text-foreground text-balance">
              Comprehensive SEO & Digital Marketing Solutions
            </h2>

            <p className="fade-up text-lg text-muted-foreground leading-relaxed">
              Welcome to Ideovate! We are your trusted partner for comprehensive SEO and 
              digital marketing solutions. We serve as your digital innovation partner, 
              providing strategies that propel your business forward.
            </p>

            <div className="fade-up space-y-4">
              {solutions.map((solution, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-gold flex-shrink-0" />
                  <span className="text-foreground">{solution}</span>
                </div>
              ))}
            </div>

            <Button asChild size="lg" className="fade-up bg-gold hover:bg-gold-dark text-white rounded-full px-8 group">
              <Link href="/about">
                Learn More
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
