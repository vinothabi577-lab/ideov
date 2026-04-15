"use client"

import { useState, useEffect, useRef } from "react"
import { Phone, Mail, MapPin, Send, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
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

    const elements = sectionRef.current?.querySelectorAll(".fade-up")
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    const formData = new FormData(e.currentTarget)
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      service: formData.get("service"),
      message: formData.get("message"),
      company: "-", // Not present in this form, so pass a dash
    }

    try {
      const scriptUrl = process.env.NEXT_PUBLIC_GOOGLE_SHEETS_SCRIPT_URL
      if (!scriptUrl) {
        console.warn("Google Sheets Script URL not configured.")
        // Fallback simulation if no URL is provided yet
        await new Promise(resolve => setTimeout(resolve, 1500))
        setIsSubmitted(true)
        return
      }

      await fetch(scriptUrl, {
        method: "POST",
        body: JSON.stringify(data),
        mode: "no-cors",
      })
      
      // With no-cors, we assume success if no network error occurred
      setIsSubmitted(true)
    } catch (error) {
      console.error("Submission error:", error)
      alert("Something went wrong. Please check your connection and try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const contactInfo = [
    {
      icon: Phone,
      label: "Phone Number",
      value: "+91 98765 43210",
      href: "tel:+919876543210"
    },
    {
      icon: Mail,
      label: "Email Address",
      value: "hello@ideovate.com",
      href: "mailto:hello@ideovate.com"
    },
    {
      icon: MapPin,
      label: "Our Location",
      value: "Mumbai, Maharashtra, India",
      href: "#"
    }
  ]

  return (
    <section ref={sectionRef} className="py-24 bg-white relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gold/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 lg:px-8 relative">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="fade-up inline-flex items-center gap-2 bg-gold/10 border border-gold/30 rounded-full px-4 py-2 mb-6">
            <span className="w-2 h-2 bg-gold rounded-full" />
            <span className="text-sm font-medium text-foreground">Contact</span>
          </div>

          <h2 className="fade-up text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-6 text-balance">
            Get In Touch With Us Today
          </h2>

          <p className="fade-up text-lg text-muted-foreground">
            Have a project in mind or any questions about how
            digital marketing can benefit your business?
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 max-w-6xl mx-auto">
          {/* Left - Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="fade-up">
              <h3 className="text-xl font-bold text-foreground mb-6">Contact Info</h3>
              <p className="text-muted-foreground mb-8">
                We&apos;d love to hear from you. Get in touch with us to discuss
                your project or ask any questions.
              </p>
            </div>

            {contactInfo.map((info, index) => (
              <a
                key={index}
                href={info.href}
                className="fade-up flex items-center gap-4 p-4 bg-cream rounded-xl hover:bg-gold/10 transition-colors group"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 bg-gold/20 rounded-xl flex items-center justify-center group-hover:bg-gold group-hover:text-white transition-colors">
                  <info.icon className="w-5 h-5 text-gold group-hover:text-white" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{info.label}</p>
                  <p className="font-medium text-foreground">{info.value}</p>
                </div>
              </a>
            ))}
          </div>

          {/* Right - Form */}
          <div className="lg:col-span-3 fade-up">
            <div className="bg-cream rounded-2xl p-8">
              <h3 className="text-xl font-bold text-foreground mb-2">Get A Quote</h3>
              <p className="text-muted-foreground mb-6">
                Fill out the form below and we&apos;ll get back to you within 24 hours.
              </p>

              {isSubmitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <h4 className="text-xl font-bold text-foreground mb-2">Thank You!</h4>
                  <p className="text-muted-foreground">
                    We&apos;ve received your message and will get back to you soon.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Full Name
                      </label>
                      <Input
                        type="text"
                        name="name"
                        placeholder="John Doe"
                        required
                        className="bg-white border-border/50 focus:border-gold"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Email Address
                      </label>
                      <Input
                        type="email"
                        name="email"
                        placeholder="john@example.com"
                        required
                        className="bg-white border-border/50 focus:border-gold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Service Type
                    </label>
                    <select
                      name="service"
                      required
                      className="w-full h-10 px-3 rounded-md border border-border/50 bg-white text-foreground focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
                    >
                      <option value="">Select a service</option>
                      <option value="seo">SEO Optimization</option>
                      <option value="social">Social Media Marketing</option>
                      <option value="ppc">Pay-Per-Click Advertising</option>
                      <option value="branding">Brand Identity & Design</option>
                      <option value="web">Website Development</option>
                      <option value="content">Content Marketing</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Your Message
                    </label>
                    <textarea
                      name="message"
                      placeholder="Tell us about your project..."
                      rows={4}
                      required
                      className="w-full px-3 py-2 rounded-md border border-border/50 bg-white text-foreground focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gold hover:bg-gold-dark text-white rounded-full py-6"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Sending...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Send className="w-5 h-5" />
                        Send Message
                      </span>
                    )}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
