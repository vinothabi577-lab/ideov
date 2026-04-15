"use client"

import { useState } from 'react'
import { Mail, Phone, MapPin, Send, Clock } from 'lucide-react'
import { MagneticButton } from '@/components/ui/magnetic-button'
import { PageHeader } from '@/components/sections/page-header'

const contactInfo = [
  {
    icon: Mail,
    label: 'Email Us',
    value: 'hello@ideovate.studio',
    href: 'mailto:hello@ideovate.studio',
  },
  {
    icon: Phone,
    label: 'Call Us',
    value: '+1 (234) 567-890',
    href: 'tel:+1234567890',
  },
  {
    icon: MapPin,
    label: 'Visit Us',
    value: 'Innovation District, SF',
    href: '#',
  },
  {
    icon: Clock,
    label: 'Hours',
    value: 'Mon - Fri: 9AM - 6PM',
    href: '#',
  },
]

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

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
        body: JSON.stringify(formData),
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

  return (
    <>
      <PageHeader
        badge="Get In Touch"
        title="Let's Start Growing"
        highlightedWord="Growing"
        description="Ready to ignite your brand? Get in touch and let's discuss how we can achieve extraordinary results together."
      />

      {/* Contact Section */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Contact Info */}
            <div>
              <h2 className="font-serif text-3xl font-bold text-foreground">
                Get In Touch
              </h2>
              <p className="mt-4 text-muted-foreground">
                We&apos;d love to hear from you. Whether you have a question about our services, pricing, or anything else, our team is ready to answer.
              </p>

              <div className="mt-10 space-y-6">
                {contactInfo.map((info) => (
                  <a
                    key={info.label}
                    href={info.href}
                    className="flex items-start gap-4 group"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold/10 text-gold transition-all group-hover:bg-gold group-hover:text-white">
                      <info.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{info.label}</p>
                      <p className="font-medium text-foreground group-hover:text-gold transition-colors">
                        {info.value}
                      </p>
                    </div>
                  </a>
                ))}
              </div>

              {/* Social Proof */}
              <div className="mt-12 rounded-xl border border-border bg-cream p-6">
                <p className="font-serif text-2xl font-bold text-foreground">
                  &ldquo;The best decision we made was partnering with Ideovate.&rdquo;
                </p>
                <p className="mt-4 text-sm text-muted-foreground">
                  — Sarah Mitchell, CEO of TechVentures Inc.
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="rounded-2xl border border-border bg-white p-8 shadow-sm">
              {isSubmitted ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gold/10">
                    <Send className="h-10 w-10 text-gold" />
                  </div>
                  <h3 className="mt-6 font-serif text-2xl font-bold text-foreground">
                    Message Sent!
                  </h3>
                  <p className="mt-2 text-muted-foreground">
                    Thank you for reaching out. We&apos;ll get back to you within 24 hours.
                  </p>
                  <MagneticButton
                    variant="ghost"
                    className="mt-6"
                    onClick={() => {
                      setIsSubmitted(false)
                      setFormData({ name: '', email: '', company: '', service: '', message: '' })
                    }}
                  >
                    Send Another Message
                  </MagneticButton>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-foreground"
                    >
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="mt-2 w-full border-0 border-b-2 border-border bg-transparent px-0 py-3 text-foreground placeholder:text-muted-foreground focus:border-gold focus:outline-none focus:ring-0"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-foreground"
                    >
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="mt-2 w-full border-0 border-b-2 border-border bg-transparent px-0 py-3 text-foreground placeholder:text-muted-foreground focus:border-gold focus:outline-none focus:ring-0"
                      placeholder="john@company.com"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="company"
                      className="block text-sm font-medium text-foreground"
                    >
                      Company
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="mt-2 w-full border-0 border-b-2 border-border bg-transparent px-0 py-3 text-foreground placeholder:text-muted-foreground focus:border-gold focus:outline-none focus:ring-0"
                      placeholder="Your Company"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="service"
                      className="block text-sm font-medium text-foreground"
                    >
                      Service Interested In
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="mt-2 w-full border-0 border-b-2 border-border bg-transparent px-0 py-3 text-foreground focus:border-gold focus:outline-none focus:ring-0"
                    >
                      <option value="">Select a service</option>
                      <option value="seo">SEO Optimization</option>
                      <option value="social">Social Media Marketing</option>
                      <option value="ads">Paid Advertising</option>
                      <option value="branding">Brand Strategy</option>
                      <option value="web">Web Development</option>
                      <option value="content">Content Creation</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-foreground"
                    >
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      className="mt-2 w-full resize-none border-0 border-b-2 border-border bg-transparent px-0 py-3 text-foreground placeholder:text-muted-foreground focus:border-gold focus:outline-none focus:ring-0"
                      placeholder="Tell us about your project..."
                    />
                  </div>

                  <MagneticButton
                    variant="primary"
                    className="w-full"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <svg
                          className="h-4 w-4 animate-spin"
                          viewBox="0 0 24 24"
                          fill="none"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          />
                        </svg>
                        Sending...
                      </span>
                    ) : (
                      <>
                        Send Message <Send className="h-4 w-4" />
                      </>
                    )}
                  </MagneticButton>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map/Location Section */}
      <section className="bg-cream py-24">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
            Based in San Francisco, <span className="text-gold">Working Worldwide</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Our team works with clients across the globe. No matter where you are, we&apos;re here to help you grow.
          </p>
          
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {['Americas', 'Europe', 'Asia-Pacific'].map((region) => (
              <div
                key={region}
                className="rounded-xl border border-border bg-white p-6 text-center"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gold/10">
                  <MapPin className="h-5 w-5 text-gold" />
                </div>
                <h3 className="mt-4 font-display font-bold text-foreground">{region}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Clients in 20+ countries
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
