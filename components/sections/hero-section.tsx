"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useEffect, useRef } from "react"

export function HeroSection() {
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

    const elements = sectionRef.current?.querySelectorAll(".fade-up, .fade-in")
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="relative min-h-[100vh] lg:min-h-screen bg-warm-white overflow-hidden pt-40 md:pt-48 lg:pt-32 flex items-start lg:items-start">
      {/* Decorative glass shapes (Fixed positioning) */}
      <div className="absolute top-[10%] left-[5%] w-32 h-32 bg-gold/5 rounded-full blur-[80px] animate-pulse pointer-events-none" />
      <div className="absolute bottom-[20%] right-[5%] w-64 h-64 bg-gold/10 rounded-full blur-[100px] pointer-events-none" />
      
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(201,162,39,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(201,162,39,0.02)_1px,transparent_1px)] bg-[size:100px_100px] pointer-events-none" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-16 lg:gap-32 items-center pt-8 lg:pt-0">
          {/* Left Content */}
          <div className="space-y-8 max-w-2xl">
            {/* Badge */}
            <div className="fade-up inline-flex items-center gap-3 bg-white/50 backdrop-blur-sm border border-gold/20 rounded-full px-4 py-2 hover:border-gold/40 transition-colors cursor-default">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-gold"></span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-gold">Elite Growth Partner</span>
            </div>

            {/* Headline */}
            <h1 className="fade-up text-4xl md:text-5xl lg:text-7xl font-display font-extrabold leading-[1.1] tracking-tight text-foreground text-balance">
              Building Brands with{" "}
              <span className="text-gold italic">Strategic</span>{" "}
              Digital Excellence
            </h1>

            {/* Description */}
            <p className="fade-up text-lg text-muted-foreground leading-relaxed max-w-lg">
              Ideovate Growth Studio specializes in transforming digital footprints. 
              We blend creative strategy with data-driven innovation to deliver 
              scalable growth for forward-thinking brands.
            </p>

            {/* CTAs */}
            <div className="fade-up flex flex-col sm:flex-row items-center gap-6 pt-4">
              <Button asChild size="lg" className="w-full sm:w-auto bg-gold hover:bg-gold-dark text-white rounded-full px-10 py-8 text-sm font-bold uppercase tracking-widest shadow-xl shadow-gold/20 active:scale-95 transition-all">
                <Link href="/contact">
                  Start Expanding
                  <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1" />
                </Link>
              </Button>
              <Link href="/services" className="group flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-foreground/70 hover:text-gold transition-colors">
                <div className="w-12 h-12 rounded-full border border-border flex items-center justify-center group-hover:border-gold transition-colors">
                  <Play className="w-4 h-4 text-gold fill-gold ml-1" />
                </div>
                <span>Our Capabilities</span>
              </Link>
            </div>

            {/* Trust indicators - Improved mobile layout */}
            <div className="fade-up pt-12 border-t border-border/40">
              <div className="flex flex-col gap-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground/60">Global Industry Leaders</p>
                <div className="flex flex-wrap items-center gap-8 md:gap-12 opacity-40 grayscale group hover:opacity-100 transition-all duration-700">
                  <span className="text-xl font-black font-display tracking-tighter hover:text-gold cursor-default transition-colors">GOOGLE</span>
                  <span className="text-xl font-black font-display tracking-tighter hover:text-gold cursor-default transition-colors">AMAZON</span>
                  <span className="text-xl font-black font-display tracking-tighter hover:text-gold cursor-default transition-colors">FEDEX</span>
                  <span className="text-xl font-black font-display tracking-tighter hover:text-gold cursor-default transition-colors">MICROSOFT</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Visual - Modernized */}
          <div className="relative fade-up hidden lg:block lg:-mt-20">
            <div className="relative max-w-[440px] ml-auto">
              {/* Animated rings */}
              <div className="absolute -inset-10 border border-gold/10 rounded-full animate-[spin_20s_linear_infinite] pointer-events-none" />
              <div className="absolute -inset-20 border border-gold/5 rounded-full animate-[spin_30s_linear_infinite_reverse] pointer-events-none" />
              
              {/* Image Container with high-end glass tilt effect */}
              <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(201,162,39,0.15)] border border-white/40">
                <Image
                  src="/images/hero-person.jpg"
                  alt="Ideovate Digital Strategy"
                  fill
                  className="object-cover transition-transform duration-1000 hover:scale-105"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 via-transparent to-transparent" />
                
                {/* Embedded Stats Overlay */}
                <div className="absolute bottom-8 left-8 right-8 p-6 bg-white/80 backdrop-blur-xl rounded-2xl border border-white/50 shadow-2xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-3xl font-black font-display text-foreground">+180%</p>
                      <p className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground">Traffic Surge</p>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-gold flex items-center justify-center text-white">
                      <TrendingUp className="w-6 h-6" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Float-reveal testimonial */}
              <div className="absolute -right-12 top-24 max-w-[200px] p-6 bg-foreground text-white rounded-3xl shadow-2xl animate-bounce-slow">
                 <div className="flex gap-1 mb-3">
                   {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 text-gold fill-gold" />)}
                 </div>
                 <p className="text-[10px] font-medium leading-relaxed italic opacity-90">&quot;The most impactful growth partner we&apos;ve experienced.&quot;</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Added missing imports for the refined visuals
import { TrendingUp, Star } from "lucide-react"
