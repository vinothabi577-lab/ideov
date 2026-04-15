"use client"

import { cn } from "@/lib/utils"
import { Sparkles } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

interface PageHeaderProps {
  badge: string
  title: string
  highlightedWord?: string
  description: string
  className?: string
}

export function PageHeader({ 
  badge, 
  title, 
  highlightedWord, 
  description,
  className 
}: PageHeaderProps) {
  const parts = highlightedWord ? title.split(highlightedWord) : [title, ""]
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section ref={ref} className={cn("relative overflow-hidden bg-gradient-to-b from-warm-white to-white pt-48 pb-20", className)}>
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-gold/5 blur-3xl opacity-50" />
        <div className="absolute -left-40 top-1/2 h-96 w-96 rounded-full bg-olive/5 blur-3xl opacity-50" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          {/* Badge */}
          <div className={cn(
            "fade-up inline-flex items-center gap-2 rounded-full bg-gold/10 px-4 py-2 font-display text-[10px] tracking-[0.3em] text-gold uppercase font-black mb-8",
            isVisible && "is-visible"
          )}>
            <Sparkles className="h-3.5 w-3.5" />
            {badge}
          </div>

          {/* Title */}
          <h1 className={cn(
            "fade-up font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-[1.1] mb-8",
            isVisible && "is-visible"
          )} style={{ transitionDelay: '200ms' }}>
            {highlightedWord ? (
              <>
                {parts[0]}
                <span className="relative inline-block">
                  <span className="relative z-10 bg-gradient-to-r from-gold to-amber-600 bg-clip-text text-transparent italic">
                    {highlightedWord}
                  </span>
                  <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" fill="none">
                    <path d="M2 10C50 4 150 4 198 10" stroke="#C9A227" strokeWidth="3" strokeLinecap="round" className="opacity-30" />
                  </svg>
                </span>
                {parts[1]}
              </>
            ) : title}
          </h1>

          {/* Description */}
          <p className={cn(
            "fade-up text-lg md:text-xl text-muted-foreground leading-relaxed",
            isVisible && "is-visible"
          )} style={{ transitionDelay: '400ms' }}>
            {description}
          </p>
        </div>
      </div>
    </section>
  )
}
