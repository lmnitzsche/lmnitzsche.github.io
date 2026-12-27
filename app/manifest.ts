import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Logan Nitzsche | Software Engineer',
    short_name: 'Logan Nitzsche',
    description: 'Software engineer building production-grade AI and full-stack systems that turn complex ideas into scalable, business-impacting products.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#2563eb',
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
      {
        src: '/favicon-32x32.png',
        sizes: '32x32',
        type: 'image/png',
      },
      {
        src: '/favicon-16x16.png',
        sizes: '16x16',
        type: 'image/png',
      },
      {
        src: '/apple-icon.png',
        sizes: '180x180',
        type: 'image/png',
      },
      {
        src: '/penn-icon.png',
        sizes: '1600x1600',
        type: 'image/png',
      },
    ],
  }
}
