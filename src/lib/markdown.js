/**
 * Small Markdown reader for guides. Supports what the guides use:
 * ## and ### headings, paragraphs, - and 1. lists, > notes, ``` code,
 * `code`, **bold** and [links](url). All text is escaped.
 */

const escapeHtml = (text) =>
  text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** "Straight" quotes become printed ones. afterCode: the text goes on after `code`. */
const printQuotes = (text, afterCode) =>
  (afterCode ? text.replace(/^"/, '\u201d').replace(/^'/, '\u2019') : text)
    .replace(/(^|[\s(*])"/g, '$1\u201c')
    .replace(/"/g, '\u201d')
    .replace(/(^|[\s(*\u201c])'/g, '$1\u2018')
    .replace(/'/g, '\u2019');

function formatText(text, afterCode) {
  return escapeHtml(printQuotes(text, afterCode))
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\(((?:https:\/\/|\/)[^)\s]*)\)/g, (_, label, url) =>
      url.startsWith('/')
        ? `<a href="${url}">${label}</a>`
        : `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`
    );
}

// Text between backticks is code, and nothing inside it is formatted.
const inline = (text) =>
  text
    .split(/(`[^`]+`)/)
    .map((part, index) =>
      part.length > 2 && part.startsWith('`')
        ? `<code>${escapeHtml(part.slice(1, -1))}</code>`
        : formatText(part, index > 0)
    )
    .join('');

export function markdownToHtml(source) {
  const lines = source.replace(/\r\n/g, '\n').split('\n');
  const html = [];
  let i = 0;

  const takeWhile = (test) => {
    const taken = [];
    while (i < lines.length && test(lines[i])) taken.push(lines[i++]);
    return taken;
  };

  while (i < lines.length) {
    const line = lines[i];

    if (!line.trim()) {
      i += 1;
    } else if (line.startsWith('```')) {
      i += 1;
      const code = takeWhile((l) => !l.startsWith('```')).join('\n');
      i += 1;
      html.push(`<pre tabindex="0"><code>${escapeHtml(code)}</code></pre>`);
    } else if (/^#{2,3} /.test(line)) {
      const level = line.startsWith('###') ? 3 : 2;
      const text = line.slice(level + 1);
      html.push(`<h${level} id="${slugify(text)}">${inline(text)}</h${level}>`);
      i += 1;
    } else if (line.startsWith('- ')) {
      const items = takeWhile((l) => l.startsWith('- '));
      html.push(`<ul>${items.map((l) => `<li>${inline(l.slice(2))}</li>`).join('')}</ul>`);
    } else if (/^\d+\. /.test(line)) {
      const items = takeWhile((l) => /^\d+\. /.test(l));
      html.push(`<ol>${items.map((l) => `<li>${inline(l.replace(/^\d+\. /, ''))}</li>`).join('')}</ol>`);
    } else if (line.startsWith('> ')) {
      const text = takeWhile((l) => l.startsWith('> ')).map((l) => l.slice(2)).join(' ');
      html.push(`<aside class="guide-note"><p>${inline(text)}</p></aside>`);
    } else {
      const text = takeWhile((l) => l.trim() && !/^(```|#{2,3} |- |\d+\. |> )/.test(l)).join(' ');
      html.push(`<p>${inline(text)}</p>`);
    }
  }

  return html.join('\n');
}
