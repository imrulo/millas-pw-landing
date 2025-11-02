import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/ThemeProvider'
import { Analytics } from '@vercel/analytics/react'
import { FloatingCTA } from '@/components/FloatingCTA'
import { StructuredData } from '@/components/StructuredData'

const inter = Inter({ subsets: ['latin'] })

// Domain configuration
const DOMAIN_NAME = 'Millas.pw'
const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://millas.pw'

// Domain semantic analysis: "Millas" suggests distance, travel, measurement, movement
// .pw is tech-forward, perfect for SaaS, tech startups, transportation, logistics, fitness
const domainContext = {
  name: DOMAIN_NAME,
  industry: ['SaaS', 'Technology', 'Transportation', 'Logistics', 'Fitness'],
  tone: 'modern-tech',
  keywords: ['millas', 'distance', 'measurement', 'tech', 'saas', 'startup'],
}

export const metadata: Metadata = {
  title: `Acquire ${DOMAIN_NAME} — Premium Digital Asset for Tech & SaaS`,
  description: `Secure ${DOMAIN_NAME} — a premium domain perfect for SaaS brands, tech startups, transportation platforms, and logistics companies. Strong SEO potential, brand authority, and instant credibility. Contact today.`,
  keywords: domainContext.keywords.join(', '),
  authors: [{ name: 'imrulo.eth' }],
  creator: 'imrulo.eth',
  publisher: 'imrulo.eth',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: BASE_URL,
    siteName: `${DOMAIN_NAME} Domain Sale`,
    title: `Acquire ${DOMAIN_NAME} — Premium Domain for Sale`,
    description: `Secure ${DOMAIN_NAME} — Premium domain with strong SEO potential and brand authority. Perfect for tech startups, SaaS brands, and logistics platforms.`,
    images: [
      {
        url: `${BASE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: `${DOMAIN_NAME} Domain Sale`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Acquire ${DOMAIN_NAME} — Premium Domain`,
    description: `Secure ${DOMAIN_NAME} — Premium domain for tech startups and SaaS brands.`,
    images: [`${BASE_URL}/og-image.png`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: BASE_URL,
  },
  icons: {
    icon: '/favicon.ico',
  },
  manifest: '/manifest.json',
  themeColor: '#1A1F35',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <StructuredData />
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          {children}
          <FloatingCTA />
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}

