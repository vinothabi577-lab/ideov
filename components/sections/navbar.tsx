"use client"

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { Menu, X, Phone } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from "@/components/ui/button"

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/results', label: 'Results' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      // Small buffer to prevent jitter
      if (window.scrollY > 10) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed left-0 right-0 z-50 px-4 lg:px-12 pointer-events-none'
      )}
      style={{
        transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
        transform: isScrolled ? 'translateY(24px)' : 'translateY(0px)',
      }}
    >
      <div 
        className={cn(
          "mx-auto pointer-events-auto will-change-[max-width,padding,background-color,border-radius,box-shadow]",
          "transition-all duration-700 cubic-bezier(0.16, 1, 0.3, 1)"
        )}
        style={{
          maxWidth: isScrolled ? '1100px' : '1536px',
          backgroundColor: isScrolled ? 'rgba(255, 255, 255, 0.85)' : 'rgba(255, 255, 255, 0)',
          backdropFilter: isScrolled ? 'blur(20px)' : 'blur(0px)',
          borderRadius: isScrolled ? '9999px' : '0px',
          padding: isScrolled ? '8px 40px' : '24px 0px',
          border: isScrolled ? '1px solid rgba(255, 255, 255, 0.4)' : '1px solid rgba(255, 255, 255, 0)',
          boxShadow: isScrolled ? '0 10px 40px -10px rgba(201, 162, 39, 0.15)' : 'none',
        }}
      >
        <div className="flex items-center">
          {/* Logo */}
          <div className="flex-1 flex items-center justify-start">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative overflow-hidden rounded-full transition-transform duration-500 group-hover:scale-105 shrink-0">
                <Image
                  src="/images/logo.jpg"
                  alt="Ideovate Growth Studio"
                  width={40}
                  height={40}
                  className={cn(
                    "rounded-full transition-all duration-700 ease-out",
                    !isScrolled && "scale-110"
                  )}
                  priority
                />
                <div className="absolute inset-0 bg-gold/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="hidden sm:flex flex-col justify-center">
                <p className={cn(
                  "font-serif font-bold tracking-tight text-foreground transition-all duration-700 leading-none mb-1",
                  isScrolled ? "text-lg" : "text-xl md:text-2xl"
                )}>
                  IDEOVATE
                </p>
                {!isScrolled && (
                  <p className="text-[8px] tracking-[0.3em] text-gold uppercase font-black leading-none animate-in fade-in slide-in-from-left-2 duration-1000">
                    Growth Studio
                  </p>
                )}
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-2 xl:gap-4 lg:flex flex-none ml-auto mr-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href))
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-5 py-2 rounded-full text-[11px] font-bold uppercase tracking-[0.2em] transition-all duration-300",
                    isActive 
                      ? "bg-gold/10 text-gold shadow-sm ring-1 ring-gold/20" 
                      : "text-foreground hover:bg-gold/5 hover:text-gold"
                  )}
                >
                  {link.label}
                </Link>
              )
            })}
          </nav>

          {/* Right side */}
          <div className="hidden items-center gap-8 lg:flex flex-none">
            {!isScrolled && (
              <a 
                href="tel:+919876543210" 
                className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground hover:text-gold transition-all duration-300 hover:translate-x-1"
              >
                <div className="w-8 h-8 rounded-full bg-gold/5 flex items-center justify-center border border-gold/10">
                  <Phone className="w-3.5 h-3.5 text-gold" />
                </div>
                <span>Connect</span>
              </a>
            )}
            <Button 
              asChild 
              className={cn(
                "transition-all duration-700 font-bold uppercase tracking-[0.2em] text-[10px] shadow-gold/20 hover:shadow-gold/30 hover:-translate-y-1 active:scale-95",
                isScrolled 
                  ? "bg-foreground text-white rounded-full px-8 py-6" 
                  : "bg-gold hover:bg-gold-dark text-white rounded-full px-10 py-7"
              )}
            >
              <Link href="/contact">
                {isScrolled ? 'Hire Us' : 'Growth Plan'}
              </Link>
            </Button>
          </div>

          {/* Mobile Menu Button with animated bar icons */}
          <button
            className="group relative p-2 lg:hidden pointer-events-auto"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <div className="relative flex flex-col items-center justify-center w-6 h-5 gap-1.5">
              <span className={cn(
                "w-full h-[1.5px] bg-foreground transition-all duration-500 ease-in-out",
                isMobileMenuOpen ? "rotate-45 translate-y-[8px]" : ""
              )} />
              <span className={cn(
                "w-full h-[1.5px] bg-foreground transition-all duration-500 ease-in-out",
                isMobileMenuOpen ? "opacity-0 scale-x-0" : "scale-x-75 origin-right"
              )} />
              <span className={cn(
                "w-full h-[1.5px] bg-foreground transition-all duration-500 ease-in-out",
                isMobileMenuOpen ? "-rotate-45 -translate-y-[8px]" : ""
              )} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay - Immersive Blur */}
      <div
        className={cn(
          'fixed inset-0 z-[60] bg-white/40 backdrop-blur-[60px] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden',
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        )}
      >
        <div className="flex flex-col h-full bg-gradient-to-b from-white/80 to-warm-white/90">
          <div className="p-10 flex justify-between items-center">
             <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3">
               <Image src="/images/logo.jpg" alt="Logo" width={40} height={40} className="rounded-full shadow-lg" />
               <span className="font-serif font-black text-2xl tracking-tight">IDEOVATE</span>
             </Link>
             <button 
               onClick={() => setIsMobileMenuOpen(false)} 
               className="group w-12 h-12 rounded-full bg-foreground text-white flex items-center justify-center transition-transform active:scale-90 hover:rotate-90 duration-500"
             >
               <X className="w-6 h-6" />
             </button>
          </div>
          
          <nav className="flex flex-col items-start justify-center flex-grow gap-10 px-12">
            {navLinks.map((link, i) => {
              const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href))
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "text-4xl md:text-6xl font-serif font-bold transition-all duration-500 px-6 py-3 rounded-2xl w-full",
                    isActive 
                      ? "bg-gold/10 text-gold translate-x-4 shadow-sm" 
                      : "text-foreground hover:text-gold hover:bg-gold/5"
                  )}
                  style={{ 
                    transitionDelay: `${i * 100}ms`,
                    opacity: isMobileMenuOpen ? 1 : 0,
                    transform: isMobileMenuOpen ? 'translateX(0)' : 'translateX(-40px)'
                  }}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              )
            })}
          </nav>
          
          <div className="p-12 mt-auto bg-foreground text-white rounded-t-[3rem] shadow-2xl animate-in slide-in-from-bottom-10 duration-700">
            <div className="flex flex-col gap-8">
              <a href="tel:+919876543210" className="flex items-center gap-4 text-xl font-medium group">
                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-gold transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <span>+91 98765 43210</span>
              </a>
              <Button asChild size="lg" className="w-full bg-gold hover:bg-gold-dark text-white rounded-full py-10 text-xl font-black uppercase tracking-widest shadow-xl shadow-gold/20">
                <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)}>
                  Start Growing
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
