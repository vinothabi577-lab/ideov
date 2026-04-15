"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Search, Share2, Megaphone, Palette, Globe, FileText, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useEffect, useRef, useState } from "react"

const services = [
  {
    icon: Search,
    title: "Search Engine Optimization",
    shortTitle: "SEO",
    description: "Optimize your online visibility and rank higher on search engines with our data-driven SEO strategies.",
    image: "/images/service-seo.jpg",
    features: ["Keyword Research", "On-Page SEO", "Technical Audits"],
    gradient: "from-amber-500 to-yellow-400"
  },
  {
    icon: Share2,
    title: "Social Media Marketing",
    shortTitle: "SMM",
    description: "Build meaningful connections and engage your audience through strategic social media campaigns.",
    image: "/images/service-social.jpg",
    features: ["Content Strategy", "Community Management", "Analytics"],
    gradient: "from-rose-500 to-pink-400"
  },
  {
    icon: Megaphone,
    title: "Pay-Per-Click Advertising",
    shortTitle: "PPC",
    description: "Maximize ROI with targeted paid advertising campaigns that convert visitors into customers.",
    image: "/images/service-ads.jpg",
    features: ["Google Ads", "Meta Ads", "Retargeting"],
    gradient: "from-blue-500 to-cyan-400"
  },
  {
    icon: Palette,
    title: "Brand Identity & Design",
    shortTitle: "Branding",
    description: "Create a memorable brand identity that resonates with your audience and stands out from competition.",
    image: "/images/service-branding.jpg",
    features: ["Logo Design", "Brand Guidelines", "Visual Identity"],
    gradient: "from-violet-500 to-purple-400"
  },
  {
    icon: Globe,
    title: "Website Development",
    shortTitle: "Web Dev",
    description: "Build stunning, responsive websites that provide exceptional user experiences and drive conversions.",
    image: "/images/service-web.jpg",
    features: ["Custom Design", "Responsive", "Fast Loading"],
    gradient: "from-emerald-500 to-teal-400"
  },
  {
    icon: FileText,
    title: "Content Marketing",
    shortTitle: "Content",
    description: "Tell your brand story through compelling content that engages, educates, and converts your audience.",
    image: "/images/service-content.jpg",
    features: ["Blog Writing", "Video Content", "Copywriting"],
    gradient: "from-orange-500 to-amber-400"
  }
]

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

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
    <section ref={sectionRef} id="services" className="py-24 bg-white relative overflow-hidden">
      {/* Animated background pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gold/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-olive/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/5 rounded-full blur-3xl" />
      </div>

      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(#C9A227 1px, transparent 1px), linear-gradient(90deg, #C9A227 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}
      />

      <div className="container mx-auto px-4 lg:px-8 relative">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="fade-up inline-flex items-center gap-2 bg-gradient-to-r from-gold/20 to-gold/10 border border-gold/30 rounded-full px-5 py-2.5 mb-6 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-gold"></span>
            </span>
            <span className="text-sm font-semibold text-foreground tracking-wide">Our Services</span>
          </div>
          
          <h2 className="fade-up text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground mb-6 text-balance leading-tight">
            Digital Marketing Services
            <span className="block text-gold mt-2">That Drive Results</span>
          </h2>
          
          <p className="fade-up text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Our expert team provides strategic solutions tailored to your unique needs. 
            Experience the power of innovative marketing that transforms businesses.
          </p>
        </div>

        {/* Services grid - Bento style */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="fade-up"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div
                className={`group relative bg-white rounded-3xl overflow-hidden border border-border/50 transition-all duration-300 h-full flex flex-col ${
                  hoveredIndex === index ? "shadow-2xl shadow-gold/20 -translate-y-2 border-gold/50" : "shadow-lg hover:shadow-xl"
                }`}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Image container */}
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Gradient overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-60 transition-opacity duration-500`} />
                  
                  {/* Floating badge */}
                  <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm rounded-full px-4 py-1.5 shadow-lg">
                    <span className="text-xs font-bold text-foreground">{service.shortTitle}</span>
                  </div>
                  
                  {/* Icon on hover */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-xl transform scale-0 group-hover:scale-100 transition-transform duration-500 delay-100">
                      <service.icon className="w-8 h-8 text-foreground" />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 lg:p-8 flex-grow flex flex-col">
                  <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-gold transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground mb-5 leading-relaxed text-sm">
                    {service.description}
                  </p>

                  {/* Features list */}
                  <div className="space-y-2 mb-6 flex-grow">
                    {service.features.map((feature, idx) => (
                      <div 
                        key={idx} 
                        className="flex items-center gap-2 text-sm text-muted-foreground"
                      >
                        <CheckCircle2 className="w-4 h-4 text-gold flex-shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Link */}
                  <Link 
                    href="/services" 
                    className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-gold transition-colors group/link mt-auto"
                  >
                    <span className="relative">
                      Learn More
                      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gold group-hover/link:w-full transition-all duration-300" />
                    </span>
                    <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>

                {/* Bottom accent line */}
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${service.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`} />
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16 fade-up">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4">
            <Button 
              asChild 
              size="lg" 
              className="bg-foreground hover:bg-foreground/90 text-white rounded-full px-8 py-6 text-base font-semibold shadow-xl shadow-foreground/20 hover:shadow-2xl hover:shadow-foreground/30 transition-all duration-300 hover:-translate-y-0.5"
            >
              <Link href="/services">
                Explore All Services
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button 
              asChild 
              variant="outline" 
              size="lg" 
              className="border-2 border-gold text-gold hover:bg-gold hover:text-white rounded-full px-8 py-6 text-base font-semibold transition-all duration-300"
            >
              <Link href="/contact">
                Get Free Consultation
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
