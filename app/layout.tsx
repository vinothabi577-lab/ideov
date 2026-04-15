import type { Metadata } from 'next'
import { Plus_Jakarta_Sans, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { Navbar } from '@/components/sections/navbar'
import { Footer } from '@/components/sections/footer'
import { GoldCursor } from '@/components/ui/gold-cursor'
import { WhatsAppButton } from '@/components/ui/whatsapp-button'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'Ideovate Growth Studio | Where Ideas Meet Innovation',
  description: 'Premium digital marketing agency that ignites brands through strategic SEO, social media, paid advertising, and creative branding solutions.',
  keywords: ['digital marketing', 'SEO', 'social media marketing', 'branding', 'growth studio', 'marketing agency'],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${inter.variable} bg-background`}>
      <body className="font-sans antialiased overflow-x-hidden">
        <GoldCursor />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
