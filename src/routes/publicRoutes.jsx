/* eslint-disable react-refresh/only-export-components -- route table, not a hot-reloaded component */
/**
 * Public routes - the pages search engines can see.
 *
 * Single source of truth for:
 * - the client router (App.jsx)
 * - the build-time pre-renderer (scripts/prerender.mjs)
 * - the sitemap
 *
 * To add a public page: add one entry here. It is pre-rendered to real HTML
 * and added to sitemap.xml on the next build. Service pages come from
 * src/data/services.js, and project
 * pages from src/data/projects.js, so add those there. Guides and blog posts
 * come from src/data/guides.js and go live on their own date.
 *
 * props  - passed to the page component
 * jsonLd - structured data added to the page's <head>
 */

import Home from '../pages/Home';
import About from '../pages/About';
import Terms from '../pages/Terms';
import RefundPolicy from '../pages/RefundPolicy';
import PrivacyPolicy from '../pages/PrivacyPolicy';
import ServicePage from '../pages/ServicePage';
import ProjectPage from '../pages/ProjectPage';
import Guides from '../pages/Guides';
import GuidePage from '../pages/GuidePage';
import { stats } from '../data/portfolio';
import { services, servicePath } from '../data/services';
import { projects, projectPath } from '../data/projects';
import { guides, guidePath, sectionOf, sections } from '../data/guides';
import { SITE_URL, aboutSchema, breadcrumbs, guideSchema, projectSchema, serviceSchema } from '../lib/structuredData';

export { SITE_URL };

export const publicRoutes = [
  {
    path: '/',
    Component: Home,
    meta: {
      title: 'The Brick Dev Studios | We Build Websites, Apps & Platforms That Grow Your Business',
      description:
        `Custom websites, web apps, online stores and business systems, built and supported by one studio. ${stats.yearsExperience} years of experience, ${stats.completedProjects} projects, ${stats.happyClients} clients.`,
    },
    sitemap: { changefreq: 'weekly', priority: '1.0' },
  },
  {
    path: '/about',
    Component: About,
    meta: {
      title: 'About Joseph Lagbalu and the studio | The Brick Dev Studios',
      description:
        'Meet Joseph Lagbalu, founder of The Brick Dev Studios in Lagos, Nigeria. What we build, how we work, verified certificates and company details.',
    },
    jsonLd: [aboutSchema()],
    sitemap: { changefreq: 'monthly', priority: '0.8' },
  },
  ...services.map((service) => {
    const path = servicePath(service.slug);
    return {
      path,
      Component: ServicePage,
      props: { service },
      meta: { title: service.metaTitle, description: service.metaDescription },
      jsonLd: [
        serviceSchema(service, path),
        breadcrumbs([
          { name: 'Home', path: '/' },
          { name: service.name, path },
        ]),
      ],
      sitemap: { changefreq: 'monthly', priority: '0.9' },
    };
  }),
  ...projects.map((project) => {
    const path = projectPath(project.id);
    return {
      path,
      Component: ProjectPage,
      props: { project },
      meta: {
        title: project.page.metaTitle,
        description: project.page.metaDescription,
      },
      jsonLd: [
        projectSchema(project, path),
        breadcrumbs([
          { name: 'Home', path: '/' },
          { name: project.name, path },
        ]),
      ],
      sitemap: { changefreq: 'monthly', priority: '0.7' },
    };
  }),
  ...Object.values(sections).map((section) => ({
    path: section.path,
    Component: Guides,
    props: { section },
    section,
    meta: { title: section.metaTitle, description: section.metaDescription },
    jsonLd: [
      breadcrumbs([
        { name: 'Home', path: '/' },
        { name: section.name, path: section.path },
      ]),
    ],
    sitemap: { changefreq: 'daily', priority: '0.8' },
  })),
  ...guides.map((guide) => {
    const path = guidePath(guide);
    return {
      path,
      Component: GuidePage,
      props: { guide },
      guide,
      meta: { title: guide.metaTitle, description: guide.description, type: 'article' },
      jsonLd: [
        guideSchema(guide, path),
        breadcrumbs([
          { name: 'Home', path: '/' },
          { name: sectionOf(guide).name, path: sectionOf(guide).path },
          { name: guide.title, path },
        ]),
      ],
      sitemap: { changefreq: 'monthly', priority: '0.7' },
    };
  }),
  {
    path: '/terms',
    Component: Terms,
    meta: {
      title: 'Terms and Conditions | The Brick Dev Studios',
      description: 'The terms that apply to projects and services from The Brick Dev Studios.',
    },
    sitemap: { changefreq: 'yearly', priority: '0.3' },
  },
  {
    path: '/refund-policy',
    Component: RefundPolicy,
    meta: {
      title: 'Refund Policy | The Brick Dev Studios',
      description: 'How refunds work for projects and services from The Brick Dev Studios.',
    },
    sitemap: { changefreq: 'yearly', priority: '0.3' },
  },
  {
    path: '/privacy-policy',
    Component: PrivacyPolicy,
    meta: {
      title: 'Privacy Policy | The Brick Dev Studios',
      description: 'How The Brick Dev Studios collects, uses and protects personal data.',
    },
    sitemap: { changefreq: 'yearly', priority: '0.3' },
  },
];
