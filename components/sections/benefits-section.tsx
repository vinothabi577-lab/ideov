"use client"

import Image from "next/image"
import { CheckCircle2 } from "lucide-react"
import { useEffect, useRef } from "react"

const benefits = [
  {
    title: "Increased Online Visibility",
    description: "Get found by your target audience through strategic SEO and content marketing."
  },
  {
    title: "Higher Conversion Rates",
    description: "Turn visitors into customers with optimized user experiences and compelling CTAs."
  },
  {
    title: "Data-Driven Decisions",
    description: "Make informed choices backed by comprehensive analytics and reporting."
  },
  {
    title: "Brand Authority",
    description: "Establish your brand as an industry leader through thought leadership content."
  },
  {
    title: "Sustainable Growth",
    description: "Build lasting success with strategies designed for long-term results."
  },
  {
    title: "Competitive Advantage",
    description: "Stay ahead of competitors with innovative marketing techniques and tools."
  }
]

export function BenefitsSection() {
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

  return (
    <section ref={sectionRef} className="py-24 bg-cream relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/4 left-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-gold/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 lg:px-8 relative">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="fade-up inline-flex items-center gap-2 bg-gold/10 border border-gold/30 rounded-full px-4 py-2 mb-6">
            <span className="w-2 h-2 bg-gold rounded-full" />
            <span className="text-sm font-medium text-foreground">Benefits</span>
          </div>
          
          <h2 className="fade-up text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-6 text-balance">
            Benefits of SEO & Digital Marketing
          </h2>
          
          <p className="fade-up text-lg text-muted-foreground">
            By investing in strategic SEO and professional marketing, you unlock a multitude 
            of advantages that drive long-term success.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Image */}
          <div className="fade-up relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-gold/20 to-transparent rounded-2xl" />
            <Image
              src="/images/benefits-growth.jpg"
              alt="Business Growth Benefits"
              width={600}
              height={500}
              className="relative rounded-xl shadow-xl w-full h-auto"
            />
          </div>

          {/* Right - Benefits list */}
          <div className="space-y-6">
            {benefits.map((benefit, index) => (
              <div 
                key={index}
                className="fade-up flex items-start gap-4 bg-white rounded-xl p-5 border border-border/50 hover:border-gold/30 hover:shadow-md transition-all duration-300"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="w-10 h-10 bg-gold/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground mb-1">{benefit.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
