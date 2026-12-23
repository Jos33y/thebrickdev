/**
 * Shared videos: /watch/<name>
 *
 * To share a video:
 *   1. Upload it to the "videos" bucket in Cloudflare R2, named like
 *      summer-campaign--x7k2.mp4 (small letters, numbers and dashes only).
 *   2. Upload a cover picture with the same name and .jpg, if you have one.
 *      Without it, the page uses a frame from the video.
 *   3. Send https://thebrickdev.com/watch/summer-campaign--x7k2
 *
 * No deploy and no list to update. The title comes from the name, and the part
 * after "--" is a random code that is not shown: it stops strangers from
 * guessing the link. To stop sharing, delete the file from the bucket.
 *
 * Views: Umami counts each visit to the page. The page also sends three events:
 * "Video played", "Video finished" and "Video downloaded".
 * Open a link once with ?me at the end to stop counting your own browser.
 *
 * page.js has the HTML. player.css and player.js go into the page as they are.
 */

import process from 'node:process';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import { missingPage, watchPage } from './page.js';

const VIDEO_BASE_URL = process.env.VIDEO_BASE_URL || 'https://videos.thebrickdev.com';
const VALID_NAME = /^[a-z0-9]+(?:-{1,2}[a-z0-9]+)*$/;
const MAX_NAME = 100;
const CACHE_MS = 60 * 1000;

const known = new Map();

const fileUrl = (name, extension) => `${VIDEO_BASE_URL}/${name}.${extension}`;

/**
 * Cloudflare keeps a copy of each address for hours. The file's own fingerprint
 * goes at the end of the address, so a replaced file shows at once.
 */
const versionedUrl = (name, extension, head) => {
  const version = head?.headers.get('etag')?.replace(/[^a-z0-9]/gi, '').slice(0, 12);
  return version ? `${fileUrl(name, extension)}?v=${version}` : fileUrl(name, extension);
};

const isValid = (name) => name.length <= MAX_NAME && VALID_NAME.test(name);

/** null only when storage clearly says "not there". If it cannot be reached, the visitor's browser tries. */
async function lookUp(name) {
  const cached = known.get(name);
  if (cached && cached.until > Date.now()) return cached.video;

  const head = (extension) =>
    fetch(fileUrl(name, extension), { method: 'HEAD', signal: AbortSignal.timeout(5000) }).catch(() => null);
  const [file, cover] = await Promise.all([head('mp4'), head('jpg')]);

  if (file?.status === 404) return null;

  const video = {
    name,
    src: versionedUrl(name, 'mp4', file),
    cover: cover?.ok ? versionedUrl(name, 'jpg', cover) : '',
    size: file?.ok ? Number(file.headers.get('content-length')) : 0,
  };
  if (file?.ok) {
    if (known.size > 500) known.clear();
    known.set(name, { video, until: Date.now() + CACHE_MS });
  }
  return video;
}

export function setUpWatch(app) {
  const hideFromSearch = (res) => res.set({ 'X-Robots-Tag': 'noindex, nofollow', 'Cache-Control': 'no-store' });

  app.get('/watch/:name', async (req, res) => {
    const name = req.params.name.toLowerCase();
    const video = isValid(name) ? await lookUp(name) : null;
    hideFromSearch(res);
    return video ? res.send(watchPage(video)) : res.status(404).send(missingPage());
  });

  // The file goes through here so that the browser saves it instead of playing it.
  app.get('/watch/:name/download', async (req, res) => {
    const name = req.params.name.toLowerCase();
    hideFromSearch(res);
    const video = isValid(name) ? await lookUp(name) : null;
    if (!video) return res.status(404).send(missingPage());

    const stop = new AbortController();
    res.on('close', () => stop.abort());

    try {
      const file = await fetch(video.src, {
        method: req.method,
        headers: req.headers.range ? { Range: req.headers.range } : {},
        signal: stop.signal,
      });
      if (file.status === 404) return res.status(404).send(missingPage());
      if (!file.ok) return res.redirect(302, video.src);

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
      return res.headersSent ? res.destroy() : res.redirect(302, video.src);
    }
  });
}
