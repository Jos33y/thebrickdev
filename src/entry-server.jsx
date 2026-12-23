/* eslint-disable react-refresh/only-export-components -- build-time server entry, not a hot-reloaded module */
/**
 * Server entry - used only at build time by scripts/prerender.mjs.
 * Renders a public page to an HTML string so search engines and link
 * previews get real content instead of an empty JavaScript shell.
 *
 * Only public routes are imported here, so the portal and Supabase
 * client never run during the build.
 */

import { renderToString } from 'react-dom/server';
import { StaticRouter, Routes, Route } from 'react-router-dom';
import { publicRoutes, SITE_URL } from './routes/publicRoutes';
import { guides, releaseTime } from './data/guides';
import { setGuideBody } from './lib/guideBodies';
import { markdownToHtml } from './lib/markdown';

const guideFiles = import.meta.glob('./content/guides/*.md', { query: '?raw', import: 'default', eager: true });
for (const guide of guides) {
  const source = guideFiles[`./content/guides/${guide.slug}.md`];
  if (!source) throw new Error(`Missing src/content/guides/${guide.slug}.md`);
  setGuideBody(guide.slug, markdownToHtml(source));
}

/** now - the moment the page is for: it shows and links only what is out by then. */
export function render(url, now) {
  return renderToString(
    <StaticRouter location={url}>
      <Routes>
        {publicRoutes.map((route) => {
          const Page = route.Component;
          return <Route key={route.path} path={route.path} element={<Page {...route.props} now={now} />} />;
        })}
      </Routes>
    </StaticRouter>
  );
}

export { publicRoutes, releaseTime, SITE_URL };
