import { SERVICES_NAV, JOIN_US_NAV } from '@/data/navigationData';

const BASE_URL = 'https://ihomestay.ca';

export default function sitemap() {
  const routes = [
    '',
    ...SERVICES_NAV.map((s) => s.href),
    '/destinations/toronto',
    '/destinations/montreal',
    '/destinations/vancouver',
    ...JOIN_US_NAV.map((j) => j.href),
    '/experiences',
    '/payment',
    '/about',
    '/contact',
    '/legal',
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1.0 : route.startsWith('/destinations/') || route.startsWith('/services/') ? 0.9 : 0.8,
  }));
}
