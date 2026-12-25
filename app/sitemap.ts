import type { MetadataRoute } from 'next';

const base = 'https://www.jumping.co.in';

// Only public, canonical pages intended to appear in Google Search belong here.
const publicRoutes = [
  '/',
  '/experiences/230-metre-bungee-jump',
  '/experiences/55-metre-bungee-jump',
  '/experiences/freestyle-bungee-jump',
  '/experiences/rafting',
  '/experiences/rafting/12-km',
  '/experiences/rafting/16-km',
  '/experiences/rafting/26-km',
  '/experiences/bungee-rafting-combo',
  '/guides/bungee-jumping-in-rishikesh',
  '/guides/river-rafting-in-rishikesh',
  '/safety',
  '/terms',
];

export default function sitemap(): MetadataRoute.Sitemap {
  return publicRoutes.map((route) => ({
    url: base + route,
    lastModified: new Date(),
    changeFrequency: route === '/' ? 'weekly' : 'monthly',
    priority: route === '/' ? 1 : route.startsWith('/experiences/') ? 0.85 : 0.5,
  }));
}
