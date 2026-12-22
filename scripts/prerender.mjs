/**
 * Pre-render public pages to static HTML, and write sitemap.xml.
 *
 * Runs after the client build and the server (SSR) build:
 *   vite build
 *   vite build --ssr src/entry-server.jsx --outDir dist-ssr
 *   node scripts/prerender.mjs
 *
 * Output in dist/:
 *   index.html          home page, pre-rendered
 *   about.html, ...     one file per public route, pre-rendered
 *   app.html            untouched app shell, served for /portal, /invoice
 *                       and any other route (see server.js)
 *   sitemap.xml         every public route
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');
const ssrEntry = path.join(root, 'dist-ssr', 'entry-server.js');

const { render, publicRoutes, SITE_URL } = await import(pathToFileURL(ssrEntry).href);

const template = await fs.readFile(path.join(distDir, 'index.html'), 'utf8');

if (!template.includes('<div id="root"></div>')) {
  throw new Error('prerender: <div id="root"></div> not found in dist/index.html');
}

// Keep an untouched copy of the shell for non-public routes.
await fs.writeFile(path.join(distDir, 'app.html'), template);

const escapeAttr = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const escapeText = (value) =>
  String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Replace the content="" of one <meta> tag, matched by name or property.
function setMeta(html, attr, key, value) {
  const pattern = new RegExp(`(<meta\\s+${attr}="${key}"\\s+content=")[^"]*(")`, 's');
  if (!pattern.test(html)) {
    throw new Error(`prerender: <meta ${attr}="${key}"> not found in template`);
  }
  return html.replace(pattern, `$1${escapeAttr(value)}$2`);
}

function pageUrl(routePath) {
  return routePath === '/' ? `${SITE_URL}/` : `${SITE_URL}${routePath}`;
}

for (const route of publicRoutes) {
  const { title, description } = route.meta;
  const url = pageUrl(route.path);

  let html = template;
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${escapeText(title)}</title>`);
  html = setMeta(html, 'name', 'title', title);
  html = setMeta(html, 'name', 'description', description);
  html = setMeta(html, 'property', 'og:url', url);
  html = setMeta(html, 'property', 'og:title', title);
  html = setMeta(html, 'property', 'og:description', description);
  html = setMeta(html, 'name', 'twitter:url', url);
  html = setMeta(html, 'name', 'twitter:title', title);
  html = setMeta(html, 'name', 'twitter:description', description);
  html = html.replace(
    /<link rel="canonical" href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${escapeAttr(url)}" />`
  );

  if (route.jsonLd) {
    // "<" is escaped so no text can close the script tag early.
    const scripts = route.jsonLd
      .map((data) => `  <script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>\n`)
      .join('');
    html = html.replace('</head>', () => `${scripts}</head>`);
  }

  const appHtml = render(route.path);
  html = html.replace('<div id="root"></div>', () => `<div id="root">${appHtml}</div>`);

  const file = route.path === '/' ? 'index.html' : `${route.path.slice(1)}.html`;
  const outPath = path.join(distDir, file);
  await fs.mkdir(path.dirname(outPath), { recursive: true });
  await fs.writeFile(outPath, html);
  console.log(`prerendered ${route.path} -> dist/${file}`);
}

// Sitemap
const lastmod = new Date().toISOString().slice(0, 10);
const urls = publicRoutes
  .map(
    (route) => `  <url>
    <loc>${pageUrl(route.path)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${route.sitemap?.changefreq ?? 'monthly'}</changefreq>
    <priority>${route.sitemap?.priority ?? '0.5'}</priority>
  </url>`
  )
  .join('\n');

await fs.writeFile(
  path.join(distDir, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`
);
console.log(`sitemap.xml written with ${publicRoutes.length} URLs`);

// The server bundle is only needed during the build.
await fs.rm(path.join(root, 'dist-ssr'), { recursive: true, force: true });
