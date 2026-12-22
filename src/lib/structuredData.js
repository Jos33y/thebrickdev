/**
 * Structured data (JSON-LD) for public pages.
 * Added to each page's <head> at build time by scripts/prerender.mjs.
 * The studio itself is described once, in index.html, under STUDIO_ID.
 */

export const SITE_URL = 'https://thebrickdev.com';
const STUDIO_ID = `${SITE_URL}/#studio`;

export function breadcrumbs(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function serviceSchema(service, path) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.metaDescription,
    url: `${SITE_URL}${path}`,
    provider: { '@id': STUDIO_ID },
    areaServed: ['Nigeria', 'United States', 'Canada', 'Germany', 'Netherlands'].map((name) => ({
      '@type': 'Country',
      name,
    })),
  };
}

export function projectSchema(project, path) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.page.title,
    description: project.page.metaDescription,
    url: `${SITE_URL}${path}`,
    image: `${SITE_URL}${project.screenshot}`,
    creator: { '@id': STUDIO_ID },
    ...(project.url && { about: { '@type': 'WebSite', name: project.name, url: project.url } }),
  };
}
