/**
 * Structured data (JSON-LD) for public pages.
 * Added to each page's <head> at build time by scripts/prerender.mjs.
 * The studio itself is described once, in index.html, under STUDIO_ID.
 */

import { contact } from '../data/portfolio';
import { certificates } from '../data/about';
import { publishedAt } from '../data/guides';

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
    ...(service.price && {
      offers: {
        '@type': 'Offer',
        priceSpecification: {
          '@type': 'PriceSpecification',
          minPrice: service.price,
          priceCurrency: 'USD',
        },
      },
    }),
    areaServed: ['Nigeria', 'United States', 'United Kingdom', 'Canada', 'Germany', 'Netherlands'].map((name) => ({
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

export function guideSchema(guide, path) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: guide.title,
    description: guide.description,
    url: `${SITE_URL}${path}`,
    mainEntityOfPage: `${SITE_URL}${path}`,
    image: `${SITE_URL}/og-image.png`,
    datePublished: publishedAt(guide),
    dateModified: guide.updated ? `${guide.updated}T08:00:00+01:00` : publishedAt(guide),
    inLanguage: 'en-GB',
    author: { '@type': 'Person', name: 'Joseph Lagbalu', url: `${SITE_URL}/about` },
    publisher: { '@id': STUDIO_ID },
  };
}

export function aboutSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: `${SITE_URL}/about`,
    mainEntity: {
      '@type': 'Person',
      name: 'Joseph Lagbalu',
      jobTitle: 'Founder and software engineer',
      image: `${SITE_URL}/joseph-lagbalu.webp`,
      worksFor: { '@id': STUDIO_ID },
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'Kwara State University' },
      sameAs: [contact.social.linkedin, contact.social.github],
      hasCredential: certificates.map((certificate) => ({
        '@type': 'EducationalOccupationalCredential',
        name: certificate.name,
        url: certificate.url,
        recognizedBy: { '@type': 'Organization', name: certificate.issuer },
      })),
    },
  };
}
