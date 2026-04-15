"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Target, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useEffect, useRef } from "react"

export function TailoredSection() {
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
    <section ref={sectionRef} className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="fade-up inline-flex items-center gap-2 bg-gold/10 border border-gold/30 rounded-full px-4 py-2 mb-6">
            <span className="w-2 h-2 bg-gold rounded-full" />
            <span className="text-sm font-medium text-foreground">Why Choose Us</span>
          </div>
          
          <h2 className="fade-up text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-6 text-balance">
            Tailored Solutions, Proven Results, and Exceptional Service
          </h2>
          
          <p className="fade-up text-lg text-muted-foreground">
            We understand that marketing is not just about promotion. Our approach is centered 
            on delivering real ROI and building lasting partnerships.
          </p>
        </div>

        {/* Two column cards */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Card - Value Proposition */}
          <div className="fade-up group bg-cream rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-500">
            <div className="relative h-64 overflow-hidden">
              <Image
                src="/images/team-meeting.jpg"
                alt="Our Value Proposition"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-cream via-transparent to-transparent" />
            </div>
            <div className="p-8">
              <div className="w-12 h-12 bg-gold/20 rounded-xl flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-gold" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-foreground mb-3">
                Explore Our Unique Value Proposition & How We Drive Business Growth
              </h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                With our innovative strategies and results-driven marketing, we ensure your brand 
                reaches its full potential in the digital landscape.
              </p>
              <Button asChild variant="outline" className="rounded-full border-foreground/20 hover:bg-foreground hover:text-white">
                <Link href="/about">
                  Learn More
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Right Cards Stack */}
          <div className="space-y-6">
            {/* Our Vision */}
            <div className="fade-up bg-white rounded-2xl p-8 border border-border/50 hover:border-gold/30 hover:shadow-lg transition-all duration-500">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gold/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-foreground mb-2">Our Vision</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    We aim to become the world&apos;s leading growth 
                    partner for businesses seeking digital transformation 
                    and sustainable success.
                  </p>
                </div>
              </div>
            </div>

            {/* Our Mission */}
            <div className="fade-up bg-white rounded-2xl p-8 border border-border/50 hover:border-gold/30 hover:shadow-lg transition-all duration-500">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gold/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-foreground mb-2">Our Mission</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    We aspire to create world-class marketing 
                    solutions that transform businesses and 
                    help them reach their fullest potential.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
