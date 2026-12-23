/**
 * Guide text, kept out of the main bundle so the home page does not carry it.
 *
 * - Build: entry-server.jsx adds every guide before pre-rendering.
 * - First visit: main.jsx picks the text up from the pre-rendered page.
 * - Moving between pages in the browser: loadGuideBody fetches that one guide.
 */

import { markdownToHtml } from './markdown';
import { guides, guidePath, isReleased } from '../data/guides';

const bodies = new Map();
const loaders = import.meta.glob('../content/guides/*.md', { query: '?raw', import: 'default' });

const guideByPath = new Map(guides.map((guide) => [guidePath(guide), guide]));

/** Links to a guide that is not out yet stay plain words until it is. */
export const liveLinks = (html, now) =>
  html?.replace(/<a href="(\/(?:guides|blog)\/[^"#]+)">(.*?)<\/a>/g, (link, path, label) =>
    import.meta.env.DEV || isReleased(guideByPath.get(path), now) ? link : label
  );

export const getGuideBody = (slug) => bodies.get(slug);
export const setGuideBody = (slug, html) => bodies.set(slug, html);

export async function loadGuideBody(slug) {
  const load = loaders[`../content/guides/${slug}.md`];
  if (!load) throw new Error(`No text for guide "${slug}"`);
  const html = markdownToHtml(await load());
  bodies.set(slug, html);
  return html;
}
