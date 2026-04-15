"use client"

import { useState } from "react"
import Link from 'next/link'
import Image from 'next/image'
import { Instagram, Linkedin, Twitter, Facebook, Youtube, Mail, Phone, MapPin, Send } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const footerLinks = {
  aboutUs: [
    { label: 'Our Story', href: '/about' },
    { label: 'Our Team', href: '/about#team' },
    { label: 'Our Vision', href: '/about#vision' },
    { label: 'Our Results', href: '/results' },
    { label: 'Careers', href: '#' },
  ],
  services: [
    { label: 'SEO Optimization', href: '/services#seo' },
    { label: 'Social Media Marketing', href: '/services#social' },
    { label: 'PPC Advertising', href: '/services#ads' },
    { label: 'Brand Identity', href: '/services#branding' },
    { label: 'Web Development', href: '/services#web' },
    { label: 'Content Marketing', href: '/services#content' },
  ],
  contact: [
    { icon: Mail, label: 'hello@ideovate.com', href: 'mailto:hello@ideovate.com' },
    { icon: Phone, label: '+91 98765 43210', href: 'tel:+919876543210' },
    { icon: MapPin, label: 'Mumbai, Maharashtra, India', href: '#' },
  ],
}

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Youtube, href: '#', label: 'YouTube' },
]

export function Footer() {
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    setSubscribed(true)
    setEmail("")
  }

  return (
    <footer className="bg-olive text-white">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/images/logo.jpg"
                alt="Ideovate Growth Studio"
                width={60}
                height={60}
                className="rounded-full border-2 border-gold"
              />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-white/70">
              By optimizing content, improving site structure, and enhancing user experience, 
              we help your business rank higher, reach more customers, and grow.
            </p>
            
            {/* Social Links */}
            <div className="mt-6 flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-all hover:bg-gold"
                  aria-label={social.label}
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* About Us Column */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6">
              About Us
            </h4>
            <ul className="space-y-3">
              {footerLinks.aboutUs.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Get In Touch Column */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6">
              Get In Touch
            </h4>
            <ul className="space-y-4">
              {footerLinks.contact.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <item.icon className="mt-0.5 h-5 w-5 text-gold flex-shrink-0" />
                  <a
                    href={item.href}
                    className="text-sm text-white/70 transition-colors hover:text-gold"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6">
              Services
            </h4>
            <ul className="space-y-3">
              {footerLinks.services.slice(0, 5).map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Column */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6">
              Subscribe Our Newsletter
            </h4>
            <p className="text-sm text-white/70 mb-4">
              Stay updated with the latest digital marketing tips and insights.
            </p>
            
            {subscribed ? (
              <div className="bg-gold/20 rounded-lg p-4 text-center">
                <p className="text-sm text-gold">Thanks for subscribing!</p>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <Input
                  type="email"
                  placeholder="Your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-gold"
                />
                <Button type="submit" size="icon" className="bg-gold hover:bg-gold-dark text-white flex-shrink-0">
                  <Send className="h-4 w-4" />
                </Button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 md:flex-row">
          <p className="text-sm text-white/60">
            &copy; {new Date().getFullYear()} Ideovate Growth Studio. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-sm text-white/60 hover:text-gold">Privacy Policy</Link>
            <Link href="#" className="text-sm text-white/60 hover:text-gold">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
