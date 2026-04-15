"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Calendar, User } from "lucide-react"
import { useEffect, useRef } from "react"

const blogPosts = [
  {
    image: "/images/blog-seo-tips.jpg",
    category: "SEO Tips",
    date: "April 10, 2026",
    author: "Ideovate Team",
    title: "12 Essential SEO Tips to Boost Your Website Ranking",
    excerpt: "Discover the proven SEO strategies that will help your website rank higher on Google and attract more organic traffic.",
    href: "#"
  },
  {
    image: "/images/blog-social-media.jpg",
    category: "Social Media",
    date: "April 8, 2026",
    author: "Marketing Team",
    title: "The Future of PPC Advertising: What to Expect in 2026",
    excerpt: "Learn about the latest PPC trends and how to maximize your advertising ROI with cutting-edge strategies.",
    href: "#"
  },
  {
    image: "/images/blog-web-design.jpg",
    category: "Web Design",
    date: "April 5, 2026",
    author: "Design Team",
    title: "The Importance of Responsive Web Design in the Mobile Age",
    excerpt: "Why responsive design is crucial for your business success and how to implement it effectively.",
    href: "#"
  }
]

export function BlogSection() {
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

  return (
    <section ref={sectionRef} className="py-24 bg-cream relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl" />
      <div className="absolute top-0 right-0 w-80 h-80 bg-gold/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 lg:px-8 relative">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="fade-up inline-flex items-center gap-2 bg-gold/10 border border-gold/30 rounded-full px-4 py-2 mb-6">
            <span className="w-2 h-2 bg-gold rounded-full" />
            <span className="text-sm font-medium text-foreground">Blog</span>
          </div>
          
          <h2 className="fade-up text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-6 text-balance">
            Insights & Innovations: Our Latest Blog Posts
          </h2>
          
          <p className="fade-up text-lg text-muted-foreground">
            Explore our blog where we share insights, success stories, and 
            expert advice to help you stay ahead in the digital landscape.
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <article
              key={index}
              className="fade-up group bg-white rounded-2xl overflow-hidden border border-border/50 hover:border-gold/30 hover:shadow-xl transition-all duration-500 hover:-translate-y-1"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-gold text-white text-xs font-medium px-3 py-1 rounded-full">
                    {post.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Meta */}
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {post.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    {post.author}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-foreground mb-3 group-hover:text-gold transition-colors line-clamp-2">
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-2">
                  {post.excerpt}
                </p>

                {/* Read More */}
                <Link 
                  href={post.href}
                  className="inline-flex items-center text-sm font-medium text-gold hover:text-gold-dark group/link"
                >
                  Read More
                  <ArrowRight className="ml-2 w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
