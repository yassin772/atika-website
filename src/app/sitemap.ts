import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://atika-asso.fr'
  const routes = [
    '/',
    '/association',
    '/actions',
    '/actions/maraude',
    '/actions/collecte',
    '/actions/cagnotte',
    '/actualites',
    '/benevole',
    '/don',
    '/contact',
    '/mentions-legales',
    '/confidentialite',
  ]

  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: route === '/' ? 1 : 0.8,
  }))
}
