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

export function render(url) {
  return renderToString(
    <StaticRouter location={url}>
      <Routes>
        {publicRoutes.map((route) => {
          const Page = route.Component;
          return <Route key={route.path} path={route.path} element={<Page {...route.props} />} />;
        })}
      </Routes>
    </StaticRouter>
  );
}

export { publicRoutes, SITE_URL };
