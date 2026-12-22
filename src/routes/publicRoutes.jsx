/**
 * Public routes - the pages search engines can see.
 *
 * Single source of truth for:
 * - the client router (App.jsx)
 * - the build-time pre-renderer (scripts/prerender.mjs)
 * - the sitemap
 *
 * To add a public page: add one entry here. It is pre-rendered to real HTML
 * and added to sitemap.xml on the next build.
 */

import Home from '../pages/Home';
import About from '../pages/About';
import Terms from '../pages/Terms';
import RefundPolicy from '../pages/RefundPolicy';
import PrivacyPolicy from '../pages/PrivacyPolicy';

export const SITE_URL = 'https://thebrickdev.com';

export const publicRoutes = [
  {
    path: '/',
    Component: Home,
    meta: {
      title: 'The Brick Dev Studios | We Build Websites, Apps & Platforms That Grow Your Business',
      description:
        'Custom websites, web apps, e-commerce stores, and platforms that bring customers, save time, and increase revenue.',
    },
    sitemap: { changefreq: 'weekly', priority: '1.0' },
  },
  {
    path: '/about',
    Component: About,
    meta: {
      title: 'About Us | The Brick Dev Studios',
      description:
        'The Brick Dev Studios is a software studio in Lagos, Nigeria, building websites, web apps and platforms for businesses worldwide.',
    },
    sitemap: { changefreq: 'monthly', priority: '0.8' },
  },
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
