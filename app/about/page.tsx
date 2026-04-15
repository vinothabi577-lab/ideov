"use client"

import Image from 'next/image'
import { Target, Lightbulb, Users, Rocket, Sparkles, ArrowRight, Shield, Zap, Globe, Heart } from 'lucide-react'
import { MagneticButton } from '@/components/ui/magnetic-button'
import { useScrollAnimation } from '@/hooks/use-scroll-animation'
import { cn } from '@/lib/utils'
import { PageHeader } from '@/components/sections/page-header'
import { useState, useEffect } from 'react'

const team = [
  { 
    name: 'Alex Morgan', 
    role: 'Founder & CEO', 
    bio: 'Visionary leader with 10+ years in digital transformation and strategic growth.',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400&h=400' 
  },
  { 
    name: 'Jordan Lee', 
    role: 'Creative Director', 
    bio: 'Award-winning designer focused on creating high-end, purpose-driven brand identities.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400&h=400' 
  },
  { 
    name: 'Taylor Kim', 
    role: 'Head of Strategy', 
    bio: 'Data architect specializing in performance marketing and market intelligence.',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400&h=400' 
  },
  { 
    name: 'Sam Rivera', 
    role: 'Tech Lead', 
    bio: 'Full-stack engineer building scalable solutions for global enterprises.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400&h=400' 
  },
]

const values = [
  {
    icon: Target,
    title: 'Results-Driven',
    description: 'We ignore vanity metrics. Every strategy is engineered around tangible ROI and measurable business growth.',
    color: 'from-gold/20 to-transparent'
  },
  {
    icon: Lightbulb,
    title: 'Innovation First',
    description: 'We don\'t follow trends—we set them. Innovation is baked into our DNA and every campaign we launch.',
    color: 'from-amber-500/20 to-transparent'
  },
  {
    icon: Heart,
    title: 'Radical Empathy',
    description: 'We treat your brand as our own. Our success is inextricably linked to yours, fostering true partnership.',
    color: 'from-olive/20 to-transparent'
  },
  {
    icon: Shield,
    title: 'Uncompromising Quality',
    description: 'Precision in every pixel. We deliver world-class excellence that matches the ambition of our clients.',
    color: 'from-gold-dark/20 to-transparent'
  },
]

const milestones = [
  { year: '2019', title: 'The Genesis', description: 'Ideovate was founded with a singular mission: to bridge the gap between creative vision and technical precision.' },
  { year: '2021', title: 'The Breakthrough', description: 'Generated over $50M in client revenue, establishing our reputation as a results-first growth studio.' },
  { year: '2023', title: 'Global Footprint', description: 'Expanded operations to 3 continents, servicing luxury brands and tech giants across the globe.' },
  { year: '2025', title: 'Future-Proofing', description: 'Integrating AI-driven insights with human creativity to define the next era of digital excellence.' },
]

function ValueCard({ value, index }: { value: typeof values[0]; index: number }) {
  const { ref, isVisible } = useScrollAnimation()
  const Icon = value.icon

  return (
    <div
      ref={ref}
      className={cn(
        'group relative overflow-hidden rounded-3xl border border-gold/10 bg-white/50 p-8 backdrop-blur-sm transition-all duration-500',
        'hover:border-gold/30 hover:shadow-2xl hover:-translate-y-2',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      )}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className={cn("absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500", value.color)} />
      
      <div className="relative z-10">
        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gold/5 group-hover:bg-gold/10 transition-colors">
          <Icon className="h-7 w-7 text-gold" />
        </div>
        <h3 className="font-serif text-2xl font-bold text-foreground mb-4">{value.title}</h3>
        <p className="text-muted-foreground leading-relaxed">{value.description}</p>
      </div>
    </div>
  )
}

export default function AboutPage() {
  return (
    <div className="overflow-x-hidden">
      <PageHeader
        badge="Our Essence"
        title="Pioneering the Future of Digital Luxury"
        highlightedWord="Luxury"
        description="We are a performance-first growth studio dedicated to transforming ambitious brands into category leaders through strategic innovation."
      />

      {/* Philosophy Section - Narrative Focus */}
      <section className="relative py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            {/* Image Side with Decorative Frames */}
            <div className="relative group">
              <div className="absolute -inset-4 border border-gold/20 rounded-3xl -rotate-2 group-hover:rotate-0 transition-transform duration-700" />
              <div className="absolute -inset-4 border border-gold/10 rounded-3xl rotate-1 group-hover:rotate-0 transition-transform duration-700 delay-100" />
              <div className="relative h-[600px] overflow-hidden rounded-2xl shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800&h=1200"
                  alt="Our Studio Space"
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-transparent to-transparent opacity-60" />
                
                {/* Float Card */}
                <div className="absolute bottom-8 left-8 right-8 p-6 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl">
                  <div className="flex gap-4">
                    <div className="h-12 w-12 rounded-full bg-gold/20 flex items-center justify-center">
                      <Zap className="h-6 w-6 text-gold" />
                    </div>
                    <div>
                      <p className="text-sm font-display tracking-widest text-gold uppercase mb-1">Our Mission</p>
                      <p className="text-white text-lg font-medium">Igniting brand potential through purposeful innovation.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Content Side */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/5 text-gold text-[10px] tracking-[0.3em] uppercase font-bold mb-6">
                <Sparkles className="h-3.5 w-3.5" />
                The Ideovate Story
              </div>
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-8">
                Crafting Digital <br />
                <span className="italic text-gold">Legacies.</span>
              </h2>
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  At Ideovate, we believe that digital presence is more than just visibility—it's an emotional resonance between brand and audience. Founded in 2019, we've dedicated ourselves to the intersection of aesthetic brilliance and technical precision.
                </p>
                <div className="grid grid-cols-2 gap-8 py-8 border-y border-border">
                  <div>
                    <p className="text-4xl font-serif font-bold text-foreground mb-1">150+</p>
                    <p className="text-sm tracking-widest text-muted-foreground uppercase">Brands Ignited</p>
                  </div>
                  <div>
                    <p className="text-4xl font-serif font-bold text-foreground mb-1">98%</p>
                    <p className="text-sm tracking-widest text-muted-foreground uppercase">Client Retention</p>
                  </div>
                </div>
                <p>
                  Our studio is purposely kept lean and elite. This allows us to work as an integrated extension of our clients, providing the agility of a boutique studio with the strategic horsepower of a global agency.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section - Modern Grid */}
      <section className="relative py-32 bg-warm-white overflow-hidden">
        {/* Background Patterns */}
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-5 pointer-events-none" style={{
          backgroundImage: 'radial-gradient(circle, #C9A227 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }} />
        
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="text-center mb-20">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">The Pillars of Our Success</h2>
            <div className="h-1 w-20 bg-gold mx-auto" />
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <ValueCard key={value.title} value={value} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Cinematic Timeline Section */}
      <section className="relative py-32 bg-white">
        <div className="mx-auto max-w-5xl px-6">
          <div className="text-center mb-24">
            <span className="text-gold text-[10px] tracking-[0.4em] uppercase font-bold block mb-4">Progressive Evolution</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">Our Journey So Far</h2>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-0 md:left-1/2 top-0 h-full w-px bg-gradient-to-b from-transparent via-gold/50 to-transparent" />

            <div className="space-y-24">
              {milestones.map((milestone, index) => (
                <div key={milestone.year} className={cn(
                  "relative flex flex-col md:flex-row items-center",
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                )}>
                  {/* Content Piece */}
                  <div className="flex-1 w-full md:w-auto pl-12 md:pl-0">
                    <div className={cn(
                      "group p-8 rounded-3xl border border-gold/10 bg-white shadow-xl hover:border-gold/30 transition-all duration-300",
                      index % 2 === 0 ? "md:mr-12" : "md:ml-12"
                    )}>
                      <div className="flex items-center gap-4 mb-4">
                        <span className="font-serif text-4xl font-bold text-gold/20 group-hover:text-gold transition-colors">{milestone.year}</span>
                        <div className="h-px flex-grow bg-gold/10" />
                      </div>
                      <h3 className="text-xl font-bold text-foreground mb-3">{milestone.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{milestone.description}</p>
                    </div>
                  </div>

                  {/* Dot */}
                  <div className="absolute left-0 md:left-1/2 top-8 md:top-1/2 md:-translate-y-1/2 -translate-x-1/2 z-10">
                    <div className="h-4 w-4 rounded-full bg-white border-2 border-gold ring-4 ring-gold/10" />
                  </div>

                  <div className="flex-1 hidden md:block" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Showcase */}
      <section className="relative py-32 bg-cream/30">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-20">
            <div className="max-w-2xl">
              <span className="text-gold text-[10px] tracking-[0.4em] uppercase font-bold block mb-4">Our Core Collective</span>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">The Minds Shaping <br /><span className="text-gold">Tomorrow.</span></h2>
            </div>
            <p className="text-muted-foreground max-w-xs pb-2">
              A bespoke collective of master strategists and precision creatives.
            </p>
          </div>

          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
            {team.map((member, index) => (
              <div key={member.name} className="group text-left" style={{ transitionDelay: `${index * 150}ms` }}>
                <div className="relative mb-8 aspect-[4/5] overflow-hidden rounded-2xl grayscale group-hover:grayscale-0 transition-all duration-700">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-foreground mb-1 group-hover:text-gold transition-colors">{member.name}</h3>
                <p className="text-xs tracking-widest text-gold uppercase font-bold mb-4">{member.role}</p>
                <p className="text-sm text-muted-foreground leading-relaxed italic opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                  "{member.bio}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Cinematic Glow */}
      <section className="relative py-32 bg-olive overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-full h-full bg-gold/5 blur-[120px] rounded-full" />
          <div className="absolute bottom-0 right-1/4 w-full h-full bg-white/5 blur-[120px] rounded-full" />
        </div>
        
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <div className="inline-flex h-20 w-20 items-center justify-center rounded-3xl bg-gold/10 backdrop-blur-xl border border-gold/20 mb-10 shadow-2xl">
             <Globe className="h-10 w-10 text-gold" />
          </div>
          <h2 className="font-serif text-4xl md:text-6xl font-bold text-white mb-8">
            Start Your <span className="italic">Evolution</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-white/70 mb-12">
            Ready to redefine what's possible? Let's collaborate to build something exceptional.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <MagneticButton href="/contact" variant="primary" className="shadow-2xl shadow-gold/20">
              Consult Our Studio
            </MagneticButton>
            <button className="text-white/80 hover:text-white transition-colors flex items-center gap-2 font-medium">
              View Our Portfolio <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
