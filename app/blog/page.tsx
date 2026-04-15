import { BlogSection } from "@/components/sections/blog-section"
import { PageHeader } from "@/components/sections/page-header"

export default function BlogPage() {
  return (
    <main className="min-h-screen">
      <PageHeader
        badge="Our Blog"
        title="Insights & Innovations"
        highlightedWord="Innovations"
        description="Explore our latest thoughts, strategy shifts, and industry updates designed to keep your brand ahead of the curve."
      />
      <BlogSection />
    </main>
  )
}
