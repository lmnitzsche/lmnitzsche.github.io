import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
    ],
    sitemap: 'https://logannitzsche.com/sitemap.xml',
    host: 'https://logannitzsche.com',
  }
}
