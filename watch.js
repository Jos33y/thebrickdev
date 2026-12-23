/**
 * Shared videos: /watch/<name>
 *
 * To share a video:
 *   1. Upload it to the "videos" bucket in Cloudflare R2, named like
 *      summer-campaign--x7k2.mp4 (small letters, numbers and dashes only).
 *   2. Send https://thebrickdev.com/watch/summer-campaign--x7k2
 *
 * No deploy and no list to update. The page title comes from the name, and the
 * part after "--" is a random code that is not shown: it stops strangers from
 * guessing the link. To stop sharing, delete the file from the bucket.
 *
 * A picture with the same name and .jpg is used as the cover, if there is one.
 *
 * Views: Umami counts each visit to the page. The page also sends three events:
 * "Video played", "Video finished" and "Video downloaded".
 * Open a link once with ?me at the end to stop counting your own browser.
 */

import process from 'node:process';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';

const VIDEO_BASE_URL = process.env.VIDEO_BASE_URL || 'https://videos.thebrickdev.com';
const SITE_URL = 'https://thebrickdev.com';
const VALID_NAME = /^[a-z0-9]+(?:-{1,2}[a-z0-9]+)*$/;
const CACHE_MS = 5 * 60 * 1000;

const known = new Map();

const fileUrl = (name, extension) => `${VIDEO_BASE_URL}/${name}.${extension}`;

/** 'missing' only when storage clearly says so. If it cannot be reached, the visitor's browser tries. */
async function lookUp(name) {
  const cached = known.get(name);
  if (cached && cached.until > Date.now()) return cached.video;

  const head = (extension) =>
    fetch(fileUrl(name, extension), { method: 'HEAD', signal: AbortSignal.timeout(5000) }).catch(() => null);
  const [file, cover] = await Promise.all([head('mp4'), head('jpg')]);

  if (file?.status === 404) return null;

  const video = { size: file?.ok ? Number(file.headers.get('content-length')) : 0, hasCover: Boolean(cover?.ok) };
  if (file?.ok) {
    if (known.size > 500) known.clear();
    known.set(name, { video, until: Date.now() + CACHE_MS });
  }
  return video;
}

function titleOf(name) {
  const words = name.split('--')[0].replaceAll('-', ' ');
  return words.charAt(0).toUpperCase() + words.slice(1);
}

// Names are checked against VALID_NAME first, so nothing here can hold HTML.
const layout = ({ title, head = '', body }) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#0a0a0a">
<title>${title}</title>
<link rel="icon" href="/favicon.ico">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,600;9..40,700&display=swap">
${head}
<style>
*{box-sizing:border-box;margin:0}
body{min-height:100vh;min-height:100dvh;display:flex;flex-direction:column;background:#0a0a0a;color:#f5f0eb;font:400 1rem/1.6 'DM Sans',system-ui,sans-serif}
main{flex:1;width:100%;max-width:1040px;margin:0 auto;padding:24px 16px;display:flex;flex-direction:column;justify-content:center;gap:20px}
video{display:block;width:100%;max-height:74vh;max-height:74dvh;background:#000;border-radius:8px}
h1{font-size:clamp(1.5rem,5vw,2.25rem);line-height:1.15;letter-spacing:-.02em;text-wrap:balance}
.bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px}
.actions{display:flex;flex-wrap:wrap;gap:12px}
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 20px;border-radius:8px;border:1px solid rgba(245,240,235,.25);background:none;color:inherit;font:600 1rem/1 'DM Sans',system-ui,sans-serif;text-decoration:none;cursor:pointer}
.btn:hover{border-color:#c54b1a}
.btn.main{background:#c54b1a;border-color:#c54b1a}
.btn.main:hover{background:#ad4116}
:focus-visible{outline:2px solid #f5f0eb;outline-offset:3px}
.note{color:#b8b0a8}
.note a{color:inherit}
footer{padding:20px 16px;text-align:center;font-size:.875rem;color:#b8b0a8}
footer a{color:inherit}
@media (max-width:560px){.actions,.btn{width:100%}}
</style>
</head>
<body>
<main>
${body}
</main>
<footer>Shared by <a href="${SITE_URL}/">The Brick Dev Studios</a></footer>
</body>
</html>`;

function watchPage(name, { size, hasCover }) {
  const title = titleOf(name);
  const cover = hasCover ? fileUrl(name, 'jpg') : '';
  const megabytes = size ? ` (${Math.max(1, Math.round(size / 1e6))} MB)` : '';

  return layout({
    title,
    head: `<meta property="og:type" content="video.other">
<meta property="og:title" content="${title}">
<meta property="og:description" content="Watch or download the video.">
<meta property="og:url" content="${SITE_URL}/watch/${name}">
<meta property="og:image" content="${cover || `${SITE_URL}/og-image.png`}">
<script>
if (new URLSearchParams(location.search).has('me')) {
  try { localStorage.setItem('umami.disabled', '1'); } catch {}
  history.replaceState(null, '', location.pathname);
}
</script>
<script defer src="https://analytics.trovarcis.com/script.js" data-website-id="63f927bd-96b1-4b78-a16b-f70c612d3b2c"></script>`,
    body: `<video id="video" controls playsinline preload="metadata"${cover ? ` poster="${cover}"` : ''} src="${fileUrl(name, 'mp4')}#t=0.1"></video>
<div class="bar">
<h1>${title}</h1>
<div class="actions">
<a class="btn main" id="download" href="/watch/${name}/download">Download${megabytes}</a>
<button class="btn" id="share" type="button">Share link</button>
</div>
</div>
<p class="note" id="problem" role="status" hidden>This browser cannot play the video. Download it and open it on your device.</p>
<script>
(function () {
  var video = document.getElementById('video');
  var share = document.getElementById('share');
  var link = location.origin + location.pathname;
  function count(event) {
    try { window.umami && umami.track(event, { video: '${name}' }); } catch (e) {}
  }
  function once(target, type, event) {
    target.addEventListener(type, function () { count(event); }, { once: true });
  }
  once(video, 'play', 'Video played');
  once(video, 'ended', 'Video finished');
  once(document.getElementById('download'), 'click', 'Video downloaded');
  video.addEventListener('error', function () { document.getElementById('problem').hidden = false; });
  share.addEventListener('click', function () {
    if (navigator.share) return navigator.share({ title: document.title, url: link }).catch(function () {});
    navigator.clipboard.writeText(link).then(function () {
      share.textContent = 'Link copied';
      setTimeout(function () { share.textContent = 'Share link'; }, 2500);
    }, function () { window.prompt('Copy this link', link); });
  });
})();
</script>`,
  });
}

const missingPage = () =>
  layout({
    title: 'Video not available',
    body: `<h1>This video is not available</h1>
<p class="note">The link may have a typing mistake, or the video is no longer shared. Ask the person who sent it to you.</p>`,
  });

export function setUpWatch(app) {
  const hideFromSearch = (res) => res.set({ 'X-Robots-Tag': 'noindex, nofollow', 'Cache-Control': 'no-store' });

  app.get('/watch/:name', async (req, res) => {
    const name = req.params.name.toLowerCase();
    const video = name.length <= 100 && VALID_NAME.test(name) ? await lookUp(name) : null;
    hideFromSearch(res);
    return video ? res.send(watchPage(name, video)) : res.status(404).send(missingPage());
  });

  // The file goes through here so that the browser saves it instead of playing it.
  app.get('/watch/:name/download', async (req, res) => {
    const name = req.params.name.toLowerCase();
    hideFromSearch(res);
    if (name.length > 100 || !VALID_NAME.test(name)) return res.status(404).send(missingPage());

    const stop = new AbortController();
    res.on('close', () => stop.abort());

    try {
      const file = await fetch(fileUrl(name, 'mp4'), {
        method: req.method,
        headers: req.headers.range ? { Range: req.headers.range } : {},
        signal: stop.signal,
      });
      if (file.status === 404) return res.status(404).send(missingPage());
      if (!file.ok) return res.redirect(302, fileUrl(name, 'mp4'));

      res.status(file.status).set({
        'Content-Type': 'video/mp4',
        'Content-Disposition': `attachment; filename="${name.split('--')[0]}.mp4"`,
      });
      for (const header of ['content-length', 'content-range', 'accept-ranges', 'etag']) {
        if (file.headers.has(header)) res.set(header, file.headers.get(header));
      }
      if (req.method === 'HEAD' || !file.body) return res.end();
      return await pipeline(Readable.fromWeb(file.body), res);
    } catch (error) {
      if (stop.signal.aborted) return undefined; // The visitor cancelled
      console.error('Video download failed:', error.message);
      return res.headersSent ? res.destroy() : res.redirect(302, fileUrl(name, 'mp4'));
    }
  });
}
