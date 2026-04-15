"use client"

import Image from 'next/image'
import { useState } from 'react'
import { 
  Search, 
  Share2, 
  Target, 
  Palette, 
  Code, 
  FileText,
  Check,
  ArrowRight,
  Sparkles,
  TrendingUp,
  Users,
  Zap
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { MagneticButton } from '@/components/ui/magnetic-button'
import { PageHeader } from '@/components/sections/page-header'

const services = [
  {
    id: 'seo',
    icon: Search,
    title: 'SEO Optimization',
    shortTitle: 'SEO',
    description: 'Dominate search rankings with our comprehensive SEO strategies. We analyze, optimize, and elevate your online presence to capture valuable organic traffic.',
    image: '/images/service-seo.jpg',
    color: 'from-amber-500 to-orange-500',
    bgColor: 'bg-amber-50',
    features: [
      'Technical SEO audits',
      'Keyword research & strategy',
      'On-page optimization',
      'Link building campaigns',
      'Local SEO optimization',
      'Performance tracking',
    ],
    stats: { value: '300%', label: 'Avg. Traffic Increase' }
  },
  {
    id: 'social',
    icon: Share2,
    title: 'Social Media Marketing',
    shortTitle: 'Social',
    description: 'Build an engaged community that loves your brand. Our social strategies create authentic connections and drive meaningful engagement across all platforms.',
    image: '/images/service-social.jpg',
    color: 'from-pink-500 to-rose-500',
    bgColor: 'bg-pink-50',
    features: [
      'Platform strategy & planning',
      'Content creation & curation',
      'Community management',
      'Influencer partnerships',
      'Social analytics & reporting',
      'Trend monitoring',
    ],
    stats: { value: '5M+', label: 'Engagements Generated' }
  },
  {
    id: 'ads',
    icon: Target,
    title: 'Paid Advertising',
    shortTitle: 'Ads',
    description: 'Maximize your ROI with precision-targeted ad campaigns. We optimize every dollar spent to deliver measurable results across Google, Meta, LinkedIn, and more.',
    image: '/images/service-ads.jpg',
    color: 'from-blue-500 to-cyan-500',
    bgColor: 'bg-blue-50',
    features: [
      'PPC campaign management',
      'Social media advertising',
      'Retargeting strategies',
      'A/B testing & optimization',
      'Budget optimization',
      'Conversion tracking',
    ],
    stats: { value: '4.5x', label: 'Average ROAS' }
  },
  {
    id: 'branding',
    icon: Palette,
    title: 'Brand Strategy',
    shortTitle: 'Branding',
    description: 'Create a distinctive brand identity that resonates with your audience. From visual identity to brand voice, we craft cohesive experiences that differentiate.',
    image: '/images/service-branding.jpg',
    color: 'from-purple-500 to-violet-500',
    bgColor: 'bg-purple-50',
    features: [
      'Brand positioning',
      'Visual identity design',
      'Brand guidelines',
      'Messaging framework',
      'Competitive analysis',
      'Brand architecture',
    ],
    stats: { value: '200+', label: 'Brands Transformed' }
  },
  {
    id: 'web',
    icon: Code,
    title: 'Web Development',
    shortTitle: 'Web Dev',
    description: 'Build stunning, high-converting websites that deliver exceptional user experiences. Our development team creates fast, responsive, and SEO-friendly sites.',
    image: '/images/service-web.jpg',
    color: 'from-emerald-500 to-teal-500',
    bgColor: 'bg-emerald-50',
    features: [
      'Custom web design',
      'Responsive development',
      'E-commerce solutions',
      'CMS integration',
      'Performance optimization',
      'Maintenance & support',
    ],
    stats: { value: '99%', label: 'Client Satisfaction' }
  },
  {
    id: 'content',
    icon: FileText,
    title: 'Content Creation',
    shortTitle: 'Content',
    description: 'Tell your story in ways that captivate and convert. Our content team produces compelling narratives across blogs, videos, and multimedia formats.',
    image: '/images/service-content.jpg',
    color: 'from-gold to-amber-600',
    bgColor: 'bg-amber-50',
    features: [
      'Content strategy',
      'Blog & article writing',
      'Video production',
      'Graphic design',
      'Email marketing',
      'Content calendars',
    ],
    stats: { value: '10K+', label: 'Pieces Created' }
  },
]

const processSteps = [
  { 
    number: '01', 
    title: 'Discovery', 
    description: 'Deep dive into your brand, goals, and market landscape',
    icon: Sparkles
  },
  { 
    number: '02', 
    title: 'Strategy', 
    description: 'Custom roadmap aligned with your business objectives',
    icon: TrendingUp
  },
  { 
    number: '03', 
    title: 'Execute', 
    description: 'Implementation with precision, creativity, and care',
    icon: Zap
  },
  { 
    number: '04', 
    title: 'Optimize', 
    description: 'Continuous improvement based on data-driven insights',
    icon: Users
  },
]

export default function ServicesPage() {
  const [activeService, setActiveService] = useState<string>('seo')
  const currentService = services.find(s => s.id === activeService) || services[0]

  return (
    <>
      <PageHeader
        badge="Our Services"
        title="Solutions That Transform"
        highlightedWord="Transform"
        description="Comprehensive digital marketing services designed to elevate your brand, drive meaningful engagement, and deliver measurable results."
      />

      {/* Interactive Services Section */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          {/* Service Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-16">
            {services.map((service) => {
              const Icon = service.icon
              return (
                <button
                  key={service.id}
                  onClick={() => setActiveService(service.id)}
                  className={cn(
                    "flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-all duration-300",
                    activeService === service.id
                      ? "bg-olive text-white shadow-lg shadow-olive/25 scale-105"
                      : "bg-cream text-foreground hover:bg-gold/10 hover:text-gold"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {service.shortTitle}
                </button>
              )
            })}
          </div>

          {/* Active Service Display */}
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            {/* Image Side */}
            <div className="relative">
              <div className={cn("absolute -inset-4 rounded-3xl bg-gradient-to-br opacity-20 blur-2xl", currentService.color)} />
              <div className="relative overflow-hidden rounded-3xl">
                <Image
                  src={currentService.image}
                  alt={currentService.title}
                  width={600}
                  height={400}
                  className="h-[400px] w-full object-cover transition-transform duration-700 hover:scale-105"
                />
                {/* Overlay Stats Card */}
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="rounded-2xl bg-white/90 backdrop-blur-md p-6 shadow-xl">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className={cn("text-4xl font-bold bg-gradient-to-r bg-clip-text text-transparent", currentService.color)}>
                          {currentService.stats.value}
                        </p>
                        <p className="text-sm text-muted-foreground">{currentService.stats.label}</p>
                      </div>
                      <div className={cn("flex h-14 w-14 items-center justify-center rounded-2xl", currentService.bgColor)}>
                        <currentService.icon className={cn("h-7 w-7 bg-gradient-to-r bg-clip-text", currentService.color.replace('from-', 'text-').split(' ')[0])} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Content Side */}
            <div>
              <div className={cn("inline-flex items-center gap-2 rounded-full px-4 py-2 mb-6", currentService.bgColor)}>
                <currentService.icon className="h-4 w-4 text-foreground" />
                <span className="text-sm font-medium">{currentService.shortTitle}</span>
              </div>
              
              <h2 className="font-serif text-4xl font-bold text-foreground md:text-5xl">
                {currentService.title}
              </h2>
              
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                {currentService.description}
              </p>

              {/* Features Grid */}
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {currentService.features.map((feature, idx) => (
                  <div 
                    key={feature}
                    className="flex items-center gap-3 rounded-xl bg-cream/50 p-4 transition-colors hover:bg-cream"
                    style={{ animationDelay: `${idx * 100}ms` }}
                  >
                    <div className={cn("flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-r text-white", currentService.color)}>
                      <Check className="h-3 w-3" />
                    </div>
                    <span className="text-sm font-medium text-foreground">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="mt-10 flex flex-wrap gap-4">
                <MagneticButton href="/contact" variant="primary">
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4" />
                </MagneticButton>
                <MagneticButton href="/results" variant="secondary">
                  View Case Studies
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* All Services Grid */}
      <section className="bg-cream py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <span className="font-display text-xs tracking-[0.3em] text-gold uppercase">
              Complete Solutions
            </span>
            <h2 className="mt-4 font-serif text-4xl font-bold text-foreground md:text-5xl">
              Everything You Need to Grow
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <div
                  key={service.id}
                  className="group relative overflow-hidden rounded-3xl bg-white p-8 shadow-sm transition-all duration-500 hover:shadow-xl hover:-translate-y-2"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Background Gradient on Hover */}
                  <div className={cn(
                    "absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-500 group-hover:opacity-5",
                    service.color
                  )} />
                  
                  {/* Icon */}
                  <div className={cn(
                    "relative mb-6 flex h-16 w-16 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110",
                    service.bgColor
                  )}>
                    <Icon className="h-8 w-8 text-foreground" />
                  </div>

                  {/* Content */}
                  <h3 className="relative font-serif text-xl font-bold text-foreground mb-3">
                    {service.title}
                  </h3>
                  <p className="relative text-muted-foreground text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Stats */}
                  <div className="relative flex items-center justify-between pt-6 border-t border-border">
                    <div>
                      <p className={cn("text-2xl font-bold bg-gradient-to-r bg-clip-text text-transparent", service.color)}>
                        {service.stats.value}
                      </p>
                      <p className="text-xs text-muted-foreground">{service.stats.label}</p>
                    </div>
                    <button
                      onClick={() => setActiveService(service.id)}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-cream text-foreground transition-all duration-300 group-hover:bg-olive group-hover:text-white"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Process Timeline - Enhanced */}
      <section className="relative bg-gradient-to-b from-white via-cream/30 to-white py-32 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-gold/5 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-olive/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-gold/3 to-transparent rounded-full" />
        </div>

        {/* Grid Pattern Overlay */}
        <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

        <div className="relative mx-auto max-w-7xl px-6">
          {/* Section Header */}
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-gold/10 via-gold/20 to-gold/10 px-6 py-3 mb-6">
              <div className="flex h-2 w-2 rounded-full bg-gold animate-pulse" />
              <span className="font-display text-xs tracking-[0.3em] text-gold uppercase font-medium">
                Our Process
              </span>
              <div className="flex h-2 w-2 rounded-full bg-gold animate-pulse" />
            </div>
            <h2 className="font-serif text-5xl font-bold text-foreground md:text-6xl lg:text-7xl">
              How We{' '}
              <span className="relative inline-block">
                <span className="relative z-10 bg-gradient-to-r from-gold via-amber-500 to-gold bg-clip-text text-transparent">
                  Deliver
                </span>
                <div className="absolute -bottom-2 left-0 right-0 h-3 bg-gradient-to-r from-gold/20 via-gold/40 to-gold/20 blur-sm" />
              </span>
              {' '}Results
            </h2>
            <p className="mt-6 mx-auto max-w-2xl text-lg text-muted-foreground leading-relaxed">
              Our proven four-step methodology transforms ideas into measurable success, 
              ensuring every project exceeds expectations.
            </p>
          </div>

          {/* Process Steps - Horizontal Timeline for Desktop */}
          <div className="relative">
            {/* Animated Connection Line - Desktop */}
            <div className="hidden lg:block absolute top-[100px] left-[10%] right-[10%] h-1">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-border to-transparent rounded-full" />
              <div className="absolute inset-0 bg-gradient-to-r from-gold via-amber-500 to-gold rounded-full animate-pulse" style={{ clipPath: 'inset(0 70% 0 0)' }} />
            </div>

            {/* Vertical Line - Mobile/Tablet */}
            <div className="lg:hidden absolute left-8 md:left-1/2 top-0 bottom-0 w-1 md:-translate-x-1/2">
              <div className="absolute inset-0 bg-gradient-to-b from-gold/20 via-gold to-gold/20 rounded-full" />
            </div>

            <div className="grid gap-8 lg:grid-cols-4 lg:gap-6">
              {processSteps.map((step, index) => {
                const Icon = step.icon
                const isEven = index % 2 === 0
                return (
                  <div 
                    key={step.number} 
                    className={cn(
                      "relative group pl-20 lg:pl-0",
                      "md:pl-0 md:text-center lg:text-center"
                    )}
                  >
                    {/* Main Card */}
                    <div className={cn(
                      "relative bg-white rounded-3xl p-8 shadow-lg transition-all duration-500",
                      "hover:shadow-2xl hover:-translate-y-3 hover:bg-gradient-to-br hover:from-white hover:to-cream/50",
                      "border border-transparent hover:border-gold/20",
                      "lg:mt-0"
                    )}>
                      {/* Glow Effect on Hover */}
                      <div className="absolute -inset-px rounded-3xl bg-gradient-to-br from-gold/0 via-gold/0 to-gold/0 opacity-0 group-hover:opacity-100 group-hover:from-gold/20 group-hover:via-transparent group-hover:to-amber-500/20 transition-all duration-500 blur-xl -z-10" />
                      
                      {/* Step Number Badge */}
                      <div className="absolute -top-4 -right-4 lg:right-auto lg:left-1/2 lg:-translate-x-1/2 z-20">
                        <div className="relative">
                          <div className="absolute inset-0 bg-gradient-to-br from-gold to-amber-600 rounded-2xl blur-lg opacity-50 group-hover:opacity-80 transition-opacity" />
                          <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-gold to-amber-600 text-white font-bold text-lg shadow-lg transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                            {step.number}
                          </div>
                        </div>
                      </div>

                      {/* Icon Container */}
                      <div className="relative mb-6 mx-auto w-fit">
                        <div className="absolute inset-0 bg-gradient-to-br from-gold/20 to-olive/20 rounded-full blur-xl scale-150 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-cream to-white shadow-inner ring-2 ring-gold/10 group-hover:ring-gold/30 transition-all duration-300">
                          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-olive to-olive/80 shadow-lg transform group-hover:scale-110 transition-transform duration-300">
                            <Icon className="h-7 w-7 text-white" />
                          </div>
                        </div>
                        {/* Orbiting Dot */}
                        <div className="absolute top-0 left-1/2 w-3 h-3 -translate-x-1/2 -translate-y-1/2">
                          <div className="w-full h-full rounded-full bg-gold animate-ping opacity-75" />
                          <div className="absolute inset-0 rounded-full bg-gold" />
                        </div>
                      </div>

                      {/* Content */}
                      <h3 className="font-serif text-2xl font-bold text-foreground mb-3 group-hover:text-olive transition-colors">
                        {step.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {step.description}
                      </p>

                      {/* Bottom Accent Line */}
                      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-1 bg-gradient-to-r from-gold to-amber-600 rounded-full group-hover:w-1/2 transition-all duration-500" />
                    </div>

                    {/* Connection Node - Mobile */}
                    <div className="absolute left-6 top-1/2 -translate-y-1/2 lg:hidden md:left-1/2 md:-translate-x-1/2 md:top-0 md:-translate-y-full md:pt-4">
                      <div className="relative">
                        <div className="absolute inset-0 bg-gold rounded-full blur-md animate-pulse" />
                        <div className="relative w-4 h-4 rounded-full bg-gradient-to-br from-gold to-amber-600 ring-4 ring-white shadow-lg" />
                      </div>
                    </div>

                    {/* Arrow Connector - Desktop Only */}
                    {index < processSteps.length - 1 && (
                      <div className="hidden lg:flex absolute top-[100px] -right-3 z-10 transform translate-x-1/2">
                        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-white shadow-md border border-gold/20">
                          <ArrowRight className="h-3 w-3 text-gold" />
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          {/* Bottom Stats Bar */}
          <div className="mt-20 relative">
            <div className="absolute inset-0 bg-gradient-to-r from-olive via-olive/90 to-olive rounded-3xl blur-xl opacity-20" />
            <div className="relative grid grid-cols-2 md:grid-cols-4 gap-6 bg-gradient-to-r from-olive to-olive/90 rounded-3xl p-8 md:p-10">
              {[
                { value: '98%', label: 'Success Rate' },
                { value: '2-4', label: 'Weeks to Launch' },
                { value: '500+', label: 'Projects Delivered' },
                { value: '24/7', label: 'Support Available' },
              ].map((stat, idx) => (
                <div key={idx} className="text-center">
                  <p className="text-3xl md:text-4xl font-bold text-gold">{stat.value}</p>
                  <p className="text-sm text-white/70 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden bg-olive py-24">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        </div>
        
        {/* Floating Elements */}
        <div className="absolute left-10 top-10 h-32 w-32 rounded-full bg-gold/20 blur-3xl" />
        <div className="absolute right-10 bottom-10 h-40 w-40 rounded-full bg-white/10 blur-3xl" />

        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-medium text-white/80 uppercase tracking-wider">
            <Sparkles className="h-3 w-3" />
            Ready to Start?
          </span>
          <h2 className="mt-6 font-serif text-4xl font-bold text-white md:text-5xl lg:text-6xl">
            Let&apos;s Build Something{' '}
            <span className="text-gold">Amazing</span> Together
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-white/70">
            Ready to transform your digital presence? Get in touch for a free consultation 
            and discover how we can help your business grow.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <MagneticButton href="/contact" variant="primary">
              Start Your Project
              <ArrowRight className="ml-2 h-4 w-4" />
            </MagneticButton>
            <MagneticButton href="/results" variant="secondary" className="border-white/20 text-white hover:bg-white/10">
              View Our Work
            </MagneticButton>
          </div>
        </div>
      </section>
    </>
  )
}
