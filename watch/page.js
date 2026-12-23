/** HTML for the shared video pages. Names are checked in index.js, so nothing here can hold HTML. */

import fs from 'node:fs';

const SITE_URL = 'https://thebrickdev.com';
const read = (file) => fs.readFileSync(new URL(file, import.meta.url), 'utf8');
const css = read('./player.css');
const player = read('./player.js');

const icon = (paths, size = 24) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;

const icons = {
  play: '<path d="M8 5.2v13.6c0 .8.9 1.3 1.6.8l10-6.8c.6-.4.6-1.2 0-1.6l-10-6.8C8.9 3.9 8 4.4 8 5.2z" fill="currentColor" stroke="none"/>',
  pause: '<rect x="6" y="4.5" width="4.5" height="15" rx="1.2" fill="currentColor" stroke="none"/><rect x="13.5" y="4.5" width="4.5" height="15" rx="1.2" fill="currentColor" stroke="none"/>',
  again: '<path d="M4 12a8 8 0 1 0 2.6-5.9"/><path d="M4 4v4.5h4.5"/>',
  sound: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4z" fill="currentColor"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6"/><path d="M18 6.5a7.8 7.8 0 0 1 0 11"/>',
  muted: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4z" fill="currentColor"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>',
  grow: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
  shrink: '<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>',
  download: '<path d="M12 4v11M7.5 11l4.5 4.5 4.5-4.5"/><path d="M4 20h16"/>',
  share: '<path d="M12 15V4M8 7.5L12 3.5l4 4"/><path d="M6 11.5H5v9h14v-9h-1"/>',
  done: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  screen: '<rect x="3" y="5" width="18" height="12.5" rx="2"/><path d="M9 21h6"/>',
};

const mark = `<svg width="36" height="30" viewBox="0 0 48 40" aria-hidden="true"><g fill="#c54b1a"><rect width="16" height="10" rx="2.5"/><rect x="20" width="24" height="10" rx="2.5"/><rect y="28" width="24" height="10" rx="2.5"/><rect x="28" y="28" width="16" height="10" rx="2.5"/></g><g fill="#5a2828"><rect y="14" width="10" height="10" rx="2.5"/><rect x="14" y="14" width="34" height="10" rx="2.5"/></g></svg>`;

const brand = `<a class="brand" href="${SITE_URL}/">${mark}<span>The Brick Dev Studios</span></a>`;

const layout = ({ title, head = '', body, state }) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#0a0a0a">
<title>${title}</title>
<link rel="icon" href="/favicon.ico">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&display=swap">
${head}
<style>${css}</style>
</head>
<body data-state="${state}">
${body}
</body>
</html>`;

const SMALL_WORDS = new Set(['a', 'an', 'and', 'at', 'by', 'for', 'from', 'in', 'of', 'on', 'or', 'the', 'to', 'with']);

/** summer-in-lagos--x7k2 -> Summer in Lagos. Small words stay small, except the first one. */
export function titleOf(name) {
  return name
    .split('--')[0]
    .split('-')
    .map((word, index) => (index > 0 && SMALL_WORDS.has(word) ? word : word.charAt(0).toUpperCase() + word.slice(1)))
    .join(' ');
}

export function watchPage({ name, src, cover, size }) {
  const title = titleOf(name);
  const megabytes = size ? `${Math.max(1, Math.round(size / 1e6))} MB` : '';

  return layout({
    title,
    state: 'cover',
    head: `<meta property="og:type" content="video.other">
<meta property="og:title" content="${title}">
<meta property="og:description" content="Watch or download the video.">
<meta property="og:url" content="${SITE_URL}/watch/${name}">
<meta property="og:image" content="${cover || `${SITE_URL}/og-image.png`}">
<script>
document.documentElement.classList.add('js');
if (new URLSearchParams(location.search).has('me')) {
  try { localStorage.setItem('umami.disabled', '1'); } catch {}
  history.replaceState(null, '', location.pathname);
}
</script>
<script defer src="https://analytics.trovarcis.com/script.js" data-website-id="63f927bd-96b1-4b78-a16b-f70c612d3b2c"></script>`,
    body: `<main class="stage" id="stage">
<video id="video" controls playsinline preload="metadata" data-name="${name}"${cover ? ` poster="${cover}"` : ''} src="${src}"></video>
<div class="shade" aria-hidden="true"></div>

<header class="top">
${brand}
<p class="now" aria-hidden="true">${title}</p>
<div class="tools">
<a class="tool only-playing" href="/watch/${name}/download" data-download aria-label="Download">${icon(icons.download)}</a>
<button class="tool" id="share" type="button">${icon(icons.share)}<span id="share-text">Share</span></button>
</div>
</header>

<section class="cover">
<h1${title.length > 24 ? ' class="long"' : ''}>${title}</h1>
<ul class="facts">
<li id="length" hidden>${icon(icons.clock, 20)}<span></span></li>
<li id="quality" hidden>${icon(icons.screen, 20)}<span></span></li>
</ul>
<p class="problem" id="problem" role="status" hidden>This browser cannot play the video. Download it and open it on your device.</p>
<div class="actions">
<button class="btn main" id="start" type="button">${icon(icons.play)}<span>Play video</span></button>
<a class="btn" href="/watch/${name}/download" data-download>${icon(icons.download)}<span>Download</span>${megabytes ? `<small>${megabytes}</small>` : ''}</a>
</div>
</section>

<div class="wait" role="status" aria-label="Loading the video"><i></i><i></i><i></i></div>

<div class="controls" id="controls">
<button class="tool" id="toggle" type="button" aria-label="Pause"><span class="if-paused">${icon(icons.play)}</span><span class="if-playing">${icon(icons.pause)}</span></button>
<div class="course">
<div class="course__loaded" id="loaded"></div>
<div class="course__played" id="played"></div>
<input id="seek" type="range" min="0" max="100" step="0.1" value="0" aria-label="Position in the video">
</div>
<p class="time" id="time">0:00</p>
<button class="tool" id="mute" type="button" aria-label="Mute"><span class="if-sound">${icon(icons.sound)}</span><span class="if-muted">${icon(icons.muted)}</span></button>
<button class="tool" id="full" type="button" aria-label="Full screen"><span class="if-small">${icon(icons.grow)}</span><span class="if-full">${icon(icons.shrink)}</span></button>
</div>
</main>
<template id="again-icon">${icon(icons.again)}</template>
<template id="done-icon">${icon(icons.done)}</template>
<template id="share-icon">${icon(icons.share)}</template>
<script>${player}</script>`,
  });
}

// Four courses of a wall, open on the left and running out of the page on the right. The gap is the video.
const wall = `<svg class="gap" viewBox="0 0 960 320" aria-hidden="true">${[0, 1, 2, 3]
  .map((row) =>
    [0, 1, 2, 3, 4, 5]
      .map((column) => {
        if (row % 2 && column === 0) return '';
        const at = `x="${column * 208 - (row % 2 ? 104 : 0)}" y="${row * 80}" width="200" height="72" rx="8"`;
        if (row === 2 && column === 3) return `<rect ${at} fill="none" stroke="#f5f0eb" stroke-opacity=".3" stroke-width="2" stroke-dasharray="8 8"/>`;
        return `<rect ${at} fill="${(row + column) % 3 === 0 ? '#c54b1a' : '#3d1a1a'}"/>`;
      })
      .join('')
  )
  .join('')}</svg>`;

export const missingPage = () =>
  layout({
    title: 'Video not available',
    state: 'missing',
    body: `<main class="stage">
${wall}
<header class="top">${brand}</header>
<section class="cover">
<h1 class="long">This video is not here any more</h1>
<p class="note">The link may have a typing mistake, or the video is no longer shared. Ask the person who sent it to you for a new link.</p>
<div class="actions"><a class="btn" href="${SITE_URL}/">Go to The Brick Dev Studios</a></div>
</section>
</main>`,
  });
