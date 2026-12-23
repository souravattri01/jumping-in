import type { MetadataRoute } from 'next';

const base = 'https://jumping.co.in';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    '',
    '/experiences/230-metre-bungee-jump',
    '/experiences/55-metre-bungee-jump',
    '/experiences/freestyle-bungee-jump',
    '/experiences/rafting',
    '/experiences/rafting/12-km',
    '/experiences/rafting/16-km',
    '/experiences/rafting/26-km',
    '/experiences/bungee-rafting-combo',
    '/safety',
    '/book',
  ];
  return routes.map((route, index) => ({
    url: base + route,
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: index === 0 ? 1 : route === '/book' ? 0.8 : 0.7,
  }));
}
