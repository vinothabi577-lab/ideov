"use client"

import Link from "next/link"
import { ArrowRight } from 'lucide-react'
import { Button } from "@/components/ui/button"

export function CtaBanner() {
  return (
    <section className="relative overflow-hidden py-24">
      {/* Golden gradient background */}
      <div className="absolute inset-0 bg-gradient-to-r from-gold via-gold-dark to-gold" />
      
      {/* Decorative pattern overlay */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.1)_25%,rgba(255,255,255,0.1)_50%,transparent_50%,transparent_75%,rgba(255,255,255,0.1)_75%)] bg-[length:60px_60px]" />
      </div>

      {/* Decorative circles */}
      <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute -right-20 top-1/2 -translate-y-1/2 w-80 h-80 bg-white/10 rounded-full blur-3xl" />

      <div className="relative container mx-auto px-4 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-white mb-6 text-balance">
          Ready to Take Your SEO to The Next Level
        </h2>
        
        <p className="max-w-2xl mx-auto text-lg text-white/90 mb-10">
          Effective techniques can bring your website to new heights. Partner with us today 
          to discover what strategic digital marketing can achieve for your business.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button asChild size="lg" className="bg-white text-gold hover:bg-cream rounded-full px-8 group">
            <Link href="/contact">
              Free Consultation
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-white/30 text-white hover:bg-white hover:text-gold rounded-full px-8">
            <Link href="/results">
              View Our Results
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
