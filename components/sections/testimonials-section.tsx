"use client"

import { useState, useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { cn } from '@/lib/utils'

const testimonials = [
  {
    quote: "Working with Ideovate has been a game-changer for our business. Their SEO strategy helped us achieve first-page rankings for competitive keywords, resulting in a 250% increase in organic traffic.",
    author: 'Sarah Mitchell',
    role: 'CEO, TechVentures Inc.',
    initials: 'SM',
    rating: 5,
    platform: 'Google'
  },
  {
    quote: "Their social media marketing transformed our online presence. We gained 50,000+ engaged followers and our engagement rate tripled. The team is responsive, creative, and results-driven.",
    author: 'Marcus Chen',
    role: 'Founder, EcoStyle Brand',
    initials: 'MC',
    rating: 5,
    platform: 'Google'
  },
  {
    quote: "The ROI from their PPC campaigns exceeded our expectations. Every rupee invested returned tenfold. Ideovate truly understands how to maximize advertising budgets effectively.",
    author: 'Elena Rodriguez',
    role: 'CMO, GlobalRetail',
    initials: 'ER',
    rating: 5,
    platform: 'Google'
  },
  {
    quote: "I was skeptical at first, but Ideovate proved their worth within months. Our website traffic increased by 180% and leads have been pouring in consistently since we started working with them.",
    author: 'Raj Patel',
    role: 'Director, FinanceHub',
    initials: 'RP',
    rating: 5,
    platform: 'Google'
  },
]

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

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
    <section ref={sectionRef} className="relative overflow-hidden bg-white py-24">
      {/* Background decorations */}
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-gold/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-gold/5 rounded-full blur-3xl" />

      <div className="relative container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="fade-up inline-flex items-center gap-2 bg-gold/10 border border-gold/30 rounded-full px-4 py-2 mb-6">
            <span className="w-2 h-2 bg-gold rounded-full" />
            <span className="text-sm font-medium text-foreground">Reviews</span>
          </div>
          
          <h2 className="fade-up text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-6 text-balance">
            What Our Clients Say On Google Reviews
          </h2>
          
          <p className="fade-up text-lg text-muted-foreground">
            Don&apos;t just take our word for it. Here are some of our 
            many positive client experiences shared on Google.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={cn(
                "fade-up bg-cream rounded-2xl p-8 border border-border/50 hover:border-gold/30 hover:shadow-lg transition-all duration-500",
                index === currentIndex && "ring-2 ring-gold/30"
              )}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Rating */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-gold fill-gold" />
                ))}
                <span className="ml-2 text-sm text-muted-foreground">{testimonial.platform}</span>
              </div>

              {/* Quote */}
              <blockquote className="text-foreground leading-relaxed mb-6">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center text-white font-bold">
                  {testimonial.initials}
                </div>
                <div>
                  <p className="font-bold text-foreground">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation */}
        <div className="mt-12 flex items-center justify-center gap-4 fade-up">
          <button
            onClick={prev}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-border text-foreground transition-all hover:border-gold hover:bg-gold hover:text-white"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Dots */}
          <div className="flex gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={cn(
                  'h-2 w-2 rounded-full transition-all',
                  index === currentIndex
                    ? 'w-8 bg-gold'
                    : 'bg-border hover:bg-gold/50'
                )}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-border text-foreground transition-all hover:border-gold hover:bg-gold hover:text-white"
            aria-label="Next testimonial"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  )
}
