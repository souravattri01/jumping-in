import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/admin/', '/api/', '/cart', '/payment/return'] },
    sitemap: 'https://jumping.co.in/sitemap.xml',
  };
}
