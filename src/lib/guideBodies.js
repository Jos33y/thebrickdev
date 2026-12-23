/**
 * Guide text, kept out of the main bundle so the home page does not carry it.
 *
 * - Build: entry-server.jsx adds every guide before pre-rendering.
 * - First visit: main.jsx picks the text up from the pre-rendered page.
 * - Moving between pages in the browser: loadGuideBody fetches that one guide.
 */

import { markdownToHtml } from './markdown';

const bodies = new Map();
const loaders = import.meta.glob('../content/guides/*.md', { query: '?raw', import: 'default' });

export const getGuideBody = (slug) => bodies.get(slug);
export const setGuideBody = (slug, html) => bodies.set(slug, html);

export async function loadGuideBody(slug) {
  const load = loaders[`../content/guides/${slug}.md`];
  if (!load) throw new Error(`No text for guide "${slug}"`);
  const html = markdownToHtml(await load());
  bodies.set(slug, html);
  return html;
}
