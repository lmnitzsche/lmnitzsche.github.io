import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'

export const metadata: Metadata = {
  metadataBase: new URL('https://logannitzsche.com'),
  title: 'Logan Nitzsche | Software Engineer',
  description: 'Software engineer building production-grade AI and full-stack systems that turn complex ideas into scalable, business-impacting products.',
  keywords: ['developer', 'portfolio', 'full stack', 'software engineer', 'Logan Nitzsche'],
  authors: [{ name: 'Logan Nitzsche' }],
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/penn-icon.png', sizes: '1600x1600', type: 'image/png' },
    ],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
    shortcut: ['/favicon-32x32.png'],
  },
  manifest: '/manifest.webmanifest',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Logan Nitzsche - Software Engineer',
    description: 'Production-grade AI and full-stack systems focused on scalability, reliability, and measurable business impact.',
    type: 'website',
    url: 'https://logannitzsche.com',
    siteName: 'Logan Nitzsche',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Logan Nitzsche - Software Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Logan Nitzsche | Software Engineer',
    description: 'Production-grade AI and full-stack systems focused on scalability, reliability, and measurable business impact.',
    images: ['/og-image.png'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        name: 'Logan Nitzsche',
        url: 'https://logannitzsche.com',
        jobTitle: 'Software Engineer',
        sameAs: [
          'https://github.com/lmnitzsche',
          'https://www.linkedin.com/in/logan-nitzsche/',
        ],
      },
      {
        '@type': 'WebSite',
        name: 'Logan Nitzsche',
        url: 'https://logannitzsche.com',
        description:
          'Software engineer building production-grade AI and full-stack systems that turn complex ideas into scalable, business-impacting products.',
      },
    ],
  }

  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  )
}
