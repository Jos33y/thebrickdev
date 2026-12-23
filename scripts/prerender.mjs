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
 *   .releases/          guides and blog posts, plus one guides.html,
 *                       blog.html and sitemap.xml for each
 *                       release time, and releases.json. server.js serves the right one, so
 *                       guides go live on their date without a new deploy.
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');
const ssrEntry = path.join(root, 'dist-ssr', 'entry-server.js');

const { render, publicRoutes, releaseTime, SITE_URL } = await import(pathToFileURL(ssrEntry).href);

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

function buildPage(route, now) {
  const { title, description } = route.meta;
  const url = pageUrl(route.path);

  let html = template;
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${escapeText(title)}</title>`);
  html = setMeta(html, 'name', 'title', title);
  html = setMeta(html, 'name', 'description', description);
  html = setMeta(html, 'property', 'og:type', route.meta.type ?? 'website');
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

  const appHtml = render(route.path, now);
  html = html.replace('<div id="root"></div>', () => `<div id="root">${appHtml}</div>`);

  return html;
}

async function write(file, text) {
  const outPath = path.join(distDir, file);
  await fs.mkdir(path.dirname(outPath), { recursive: true });
  await fs.writeFile(outPath, text);
}

for (const route of publicRoutes) {
  if (route.section) continue; // one per release time, below
  let file = route.path === '/' ? 'index.html' : `${route.path.slice(1)}.html`;
  if (route.guide) file = `.releases${route.path}.html`; // server.js opens it on its date
  await write(file, buildPage(route));
  console.log(`prerendered ${route.path} -> dist/${file}`);
}

// Lists and sitemap: one version for each moment something goes out.
const buildDate = new Date().toISOString().slice(0, 10);

function buildSitemap(now) {
  const guidesOut = publicRoutes.filter((route) => route.guide && releaseTime(route.guide) <= now);

  const urls = publicRoutes
    .filter((route) => !route.guide || guidesOut.includes(route))
    .map((route) => {
      let lastmod = buildDate;
      if (route.guide) lastmod = route.guide.updated ?? route.guide.date;
      if (route.section) {
        const inSection = guidesOut.filter((other) => other.path.startsWith(`${route.path}/`));
        lastmod = inSection.map((other) => other.guide.updated ?? other.guide.date).sort().at(-1) ?? buildDate;
      }
      return `  <url>
    <loc>${pageUrl(route.path)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${route.sitemap?.changefreq ?? 'monthly'}</changefreq>
    <priority>${route.sitemap?.priority ?? '0.5'}</priority>
  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

const guideRoutes = publicRoutes.filter((route) => route.guide);
const listRoutes = publicRoutes.filter((route) => route.section);
// A text may not link to one that comes out later: readers would get a 404.
const releaseByPath = new Map(guideRoutes.map((route) => [route.path, releaseTime(route.guide)]));
for (const route of guideRoutes) {
  for (const [, link] of render(route.path).matchAll(/href="(\/(?:guides|blog)\/[^"#]+)"/g)) {
    if (!releaseByPath.has(link) || releaseByPath.get(link) > releaseByPath.get(route.path)) {
      throw new Error(`${route.path} links to ${link}, which is missing or comes out later`);
    }
  }
}

const times = [...new Set([0, ...guideRoutes.map((route) => releaseTime(route.guide))])].sort((a, b) => a - b);

for (const time of times) {
  for (const route of listRoutes) {
    await write(`.releases/${time}${route.path}.html`, buildPage(route, time));
  }
  await write(`.releases/${time}/sitemap.xml`, buildSitemap(time));
}

await write(
  '.releases/releases.json',
  JSON.stringify({
    times,
    guides: Object.fromEntries(guideRoutes.map((route) => [route.path, releaseTime(route.guide)])),
  })
);
console.log(`guides and blog: ${guideRoutes.length} pages, ${times.length} release versions`);

// The server bundle is only needed during the build.
await fs.rm(path.join(root, 'dist-ssr'), { recursive: true, force: true });
