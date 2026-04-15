"use client"

import Image from 'next/image'
import Link from 'next/link'
import { useState, useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'
import { MagneticButton } from '@/components/ui/magnetic-button'
import { PageHeader } from '@/components/sections/page-header'
import { ArrowUpRight, TrendingUp, Filter, Sparkles, Award, Target, Users, Zap } from 'lucide-react'

const categories = ['All', 'SEO', 'Social', 'Ads', 'Branding']

const caseStudies = [
  {
    id: 1,
    title: 'TechVentures Inc.',
    category: 'SEO',
    metric: '+340%',
    metricLabel: 'Organic Traffic',
    description: 'Transformed search visibility with comprehensive SEO strategy',
    image: '/images/service-seo.jpg',
    color: 'from-blue-500 to-cyan-400',
    size: 'large',
  },
  {
    id: 2,
    title: 'EcoStyle Brand',
    category: 'Social',
    metric: '150K',
    metricLabel: 'New Followers',
    description: 'Built an engaged community through authentic content',
    image: '/images/service-social.jpg',
    color: 'from-pink-500 to-rose-400',
    size: 'small',
  },
  {
    id: 3,
    title: 'GlobalRetail',
    category: 'Ads',
    metric: '12x',
    metricLabel: 'ROAS',
    description: 'Optimized ad spend for maximum return on investment',
    image: '/images/service-ads.jpg',
    color: 'from-amber-500 to-orange-400',
    size: 'small',
  },
  {
    id: 4,
    title: 'Innovation Labs',
    category: 'Branding',
    metric: '85%',
    metricLabel: 'Brand Recognition',
    description: 'Created a distinctive identity that resonates',
    image: '/images/service-branding.jpg',
    color: 'from-violet-500 to-purple-400',
    size: 'large',
  },
  {
    id: 5,
    title: 'FinanceFlow',
    category: 'SEO',
    metric: '+520%',
    metricLabel: 'Lead Generation',
    description: 'Dominated competitive financial keywords',
    image: '/images/service-web.jpg',
    color: 'from-emerald-500 to-teal-400',
    size: 'small',
  },
  {
    id: 6,
    title: 'HealthFirst',
    category: 'Social',
    metric: '2.5M',
    metricLabel: 'Impressions',
    description: 'Viral content strategy that captured attention',
    image: '/images/service-content.jpg',
    color: 'from-red-500 to-pink-400',
    size: 'small',
  },
  {
    id: 7,
    title: 'StartupHub',
    category: 'Ads',
    metric: '-65%',
    metricLabel: 'Cost per Lead',
    description: 'Efficient campaigns that reduced acquisition costs',
    image: '/images/hero-growth.jpg',
    color: 'from-indigo-500 to-blue-400',
    size: 'large',
  },
  {
    id: 8,
    title: 'LuxuryHome',
    category: 'Branding',
    metric: '300%',
    metricLabel: 'Engagement Rate',
    description: 'Premium brand positioning that drives results',
    image: '/images/team-collaboration.jpg',
    color: 'from-gold to-amber-400',
    size: 'small',
  },
]

// Animated Counter Hook
function useCountUp(end: number, duration: number = 2000, shouldStart: boolean = false) {
  const [count, setCount] = useState(0)
  
  useEffect(() => {
    if (!shouldStart) return
    
    let startTime: number | null = null
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / duration, 1)
      setCount(Math.floor(progress * end))
      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }
    requestAnimationFrame(animate)
  }, [end, duration, shouldStart])
  
  return count
}

function AnimatedStat({ value, label, icon: Icon, delay = 0 }: { value: string, label: string, icon: typeof Award, delay?: number }) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay)
        }
      },
      { threshold: 0.1 }
    )
    
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [delay])
  
  const numericValue = parseInt(value.replace(/[^0-9]/g, '')) || 0
  const prefix = value.match(/^[^0-9]*/)?.[0] || ''
  const suffix = value.match(/[^0-9]*$/)?.[0] || ''
  const count = useCountUp(numericValue, 2000, isVisible)
  
  return (
    <div 
      ref={ref}
      className={cn(
        "group relative text-center p-8 rounded-3xl bg-white/80 backdrop-blur-sm border border-gold/10 transition-all duration-700 h-full",
        "hover:bg-white hover:shadow-xl hover:border-gold/30 hover:-translate-y-2",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      )}
    >
      {/* Glow Effect */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Icon */}
      <div className="relative mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-gold/10 to-gold/5 group-hover:from-gold/20 group-hover:to-gold/10 transition-colors">
        <Icon className="h-7 w-7 text-gold" />
      </div>
      
      {/* Value */}
      <p className="relative font-serif text-5xl font-bold text-foreground md:text-6xl">
        {prefix}{count}{suffix}
      </p>
      
      {/* Label */}
      <p className="relative mt-2 text-sm text-muted-foreground font-medium">{label}</p>
      
      {/* Bottom Line */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-1 bg-gradient-to-r from-gold to-amber-500 rounded-full group-hover:w-16 transition-all duration-500" />
    </div>
  )
}

function CaseStudyCard({ study, index }: { study: typeof caseStudies[0], index: number }) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), index * 100)
        }
      },
      { threshold: 0.1 }
    )
    
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [index])
  
  return (
    <div
      ref={ref}
      className={cn(
        'group relative overflow-hidden rounded-3xl transition-all duration-700 h-full',
        'hover:-translate-y-2',
        study.size === 'large' ? 'md:col-span-2' : '',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      )}
    >
      {/* Gradient Border Glow */}
      <div className={cn(
        "absolute -inset-px rounded-3xl bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm",
        study.color
      )} />
      
      {/* Card Inner */}
      <div className="relative bg-white rounded-3xl overflow-hidden h-full flex flex-col border border-border group-hover:border-gold/50 group-hover:shadow-2xl transition-all duration-500">
        {/* Image */}
        <div className={cn(
          'relative overflow-hidden',
          study.size === 'large' ? 'h-80' : 'h-64'
        )}>
          <Image
            src={study.image}
            alt={study.title}
            fill
            className="object-cover transition-all duration-700 group-hover:scale-110 group-hover:rotate-1"
          />
          
          {/* Gradient Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/30 to-transparent" />
          <div className={cn(
            "absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-40 transition-opacity duration-500",
            study.color
          )} />

          {/* Floating Metric Card */}
          <div className="absolute bottom-6 left-6 right-6">
            <div className="flex items-end justify-between">
              <div>
                <div className="flex items-baseline gap-2">
                  <p className="font-serif text-6xl font-bold text-white md:text-7xl drop-shadow-lg animate-in slide-in-from-bottom-4 duration-500">
                    {study.metric}
                  </p>
                  <Sparkles className="h-6 w-6 text-gold animate-pulse" />
                </div>
                <p className="text-sm text-white/80 mt-1 font-medium">{study.metricLabel}</p>
              </div>
              
              {/* Arrow Button */}
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm border border-white/20 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                <ArrowUpRight className="h-6 w-6 text-white" />
              </div>
            </div>
          </div>

          {/* Category Badge */}
          <div className="absolute top-4 right-4">
            <span className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold text-white shadow-lg backdrop-blur-sm",
              "bg-gradient-to-r",
              study.color
            )}>
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              {study.category}
            </span>
          </div>
          
          {/* Top Left Decoration */}
          <div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm border border-white/20">
              <Target className="h-5 w-5 text-white" />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="relative p-6 flex-grow flex flex-col justify-between">
          {/* Background Pattern */}
          <div className="absolute top-0 right-0 w-32 h-32 opacity-5" style={{
            backgroundImage: `radial-gradient(circle, currentColor 1px, transparent 1px)`,
            backgroundSize: '8px 8px'
          }} />
          
          <div className="relative">
            <h3 className="font-serif text-2xl font-bold text-foreground group-hover:text-gold transition-colors duration-300">
              {study.title}
            </h3>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              {study.description}
            </p>

            {/* View Link */}
            <div className="mt-5 flex items-center gap-2 text-gold">
              <span className="relative text-sm font-semibold">
                View Case Study
                <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-gold group-hover:w-full transition-all duration-500" />
              </span>
              <ArrowUpRight className="h-4 w-4 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
            </div>
          </div>
        </div>
        
        {/* Bottom Gradient Line */}
        <div className={cn(
          "absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity duration-500",
          study.color
        )} />
      </div>
    </div>
  )
}

export default function ResultsPage() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [isFilterVisible, setIsFilterVisible] = useState(false)

  useEffect(() => {
    setTimeout(() => setIsFilterVisible(true), 500)
  }, [])

  const filteredStudies = activeCategory === 'All'
    ? caseStudies
    : caseStudies.filter((study) => study.category === activeCategory)

  return (
    <>
      <PageHeader
        badge="Proven Results"
        title="Proof of Performance"
        highlightedWord="Performance"
        description="Real results from real partnerships. Discover how we've helped brands achieve exceptional growth and transform their digital presence."
      />

      {/* Results Summary */}
      <section className="relative bg-gradient-to-b from-white via-cream/30 to-white py-20 overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-40 h-40 bg-gold/5 rounded-full blur-3xl" />
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-40 h-40 bg-olive/5 rounded-full blur-3xl" />
        
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <AnimatedStat value="150+" label="Projects Delivered" icon={Award} delay={0} />
            <AnimatedStat value="$50M+" label="Revenue Generated" icon={TrendingUp} delay={100} />
            <AnimatedStat value="500%" label="Average ROI" icon={Target} delay={200} />
            <AnimatedStat value="98%" label="Client Retention" icon={Users} delay={300} />
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="relative bg-white py-12 overflow-hidden">
        <div className="mx-auto max-w-7xl px-6">
          <div className={cn(
            "flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-700",
            isFilterVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}>
            {/* Filter Icon */}
            <div className="flex items-center gap-2 text-muted-foreground">
              <Filter className="h-4 w-4" />
              <span className="text-sm font-medium">Filter by:</span>
            </div>
            
            {/* Filter Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-2 p-2 rounded-2xl bg-cream/50">
              {categories.map((category, idx) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    'relative rounded-xl px-6 py-2.5 text-sm font-medium transition-all duration-300 overflow-hidden',
                    activeCategory === category
                      ? 'text-white shadow-lg'
                      : 'text-foreground hover:bg-white hover:shadow-md'
                  )}
                  style={{ transitionDelay: `${idx * 50}ms` }}
                >
                  {/* Active Background */}
                  {activeCategory === category && (
                    <div className="absolute inset-0 bg-gradient-to-r from-gold to-amber-600 animate-in zoom-in duration-300 rounded-xl" />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    {activeCategory === category && (
                      <Zap className="h-3.5 w-3.5 animate-pulse" />
                    )}
                    {category}
                  </span>
                </button>
              ))}
            </div>
          </div>
          
          {/* Active Filter Indicator */}
          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground">
              Showing <span className="font-semibold text-foreground">{filteredStudies.length}</span> {filteredStudies.length === 1 ? 'project' : 'projects'}
              {activeCategory !== 'All' && (
                <> in <span className="font-semibold text-gold">{activeCategory}</span></>
              )}
            </p>
          </div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="relative bg-white pb-24 overflow-hidden">
        {/* Background Decorations */}
        <div className="absolute top-1/4 left-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-64 h-64 bg-olive/5 rounded-full blur-3xl" />
        
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredStudies.map((study, index) => (
              <CaseStudyCard key={study.id} study={study} index={index} />
            ))}
          </div>
          
          {/* Load More Button */}
          <div className="mt-16 text-center">
            <button className="group relative inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 font-medium text-foreground shadow-lg border border-border hover:border-gold/50 hover:shadow-xl transition-all duration-300">
              <span>Load More Projects</span>
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-cream group-hover:bg-gold/10 transition-colors">
                <ArrowUpRight className="h-4 w-4 text-gold" />
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-gradient-to-br from-olive via-olive/95 to-olive py-28">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>
        
        {/* Dot Pattern */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
          backgroundSize: '30px 30px'
        }} />
        
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          {/* Icon */}
          <div className="inline-flex items-center justify-center h-20 w-20 rounded-3xl bg-gradient-to-br from-gold to-amber-600 shadow-2xl shadow-gold/30 mb-8 animate-bounce">
            <TrendingUp className="h-10 w-10 text-white" />
          </div>
          
          {/* Heading */}
          <h2 className="font-serif text-4xl font-bold text-white md:text-5xl lg:text-6xl">
            Ready for Your{' '}
            <span className="relative">
              <span className="bg-gradient-to-r from-gold via-amber-400 to-gold bg-clip-text text-transparent">
                Success Story?
              </span>
            </span>
          </h2>
          
          {/* Description */}
          <p className="mx-auto mt-6 max-w-xl text-lg text-white/70 leading-relaxed">
            Join our portfolio of successful brands. Let&apos;s create results worth showcasing together.
          </p>
          
          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <MagneticButton href="/contact" variant="primary" className="shadow-xl shadow-gold/30">
              Start Your Journey
            </MagneticButton>
            <a href="#" className="group inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors font-medium">
              <span>View Our Process</span>
              <ArrowUpRight className="h-4 w-4 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
          </div>
        </div>
      </section>
      
      {/* Custom Animations */}
      <style jsx>{`
        @keyframes draw {
          from {
            stroke-dashoffset: 200;
          }
          to {
            stroke-dashoffset: 0;
          }
        }
        .animate-draw {
          stroke-dasharray: 200;
          animation: draw 1s ease-out forwards;
          animation-delay: 0.5s;
          stroke-dashoffset: 200;
        }
      `}</style>
    </>
  )
}
