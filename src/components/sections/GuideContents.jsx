/**
 * GuideContents - the sections of a guide, with the one being read marked.
 * On a phone it is closed and sits above the text.
 */

import { useEffect, useMemo, useState } from 'react';
import { BrickIcon } from '../common';

const readHeadings = (html = '') =>
  [...html.matchAll(/<h2 id="([^"]+)">(.*?)<\/h2>/g)].map(([, id, label]) => ({
    id,
    label: label.replace(/<[^>]+>/g, ''),
  }));

const GuideContents = ({ html }) => {
  const headings = useMemo(() => readHeadings(html), [html]);
  const [current, setCurrent] = useState(null);

  useEffect(() => {
    if (headings.length === 0) return undefined;
    // The section being read is the last one whose title has passed the top third of the screen.
    const mark = () => {
      const line = window.innerHeight / 3;
      const passed = headings.filter(({ id }) => document.getElementById(id)?.getBoundingClientRect().top < line);
      setCurrent(passed.at(-1)?.id ?? null);
    };
    mark();
    window.addEventListener('scroll', mark, { passive: true });
    return () => window.removeEventListener('scroll', mark);
  }, [headings]);

  if (headings.length < 3) return null;

  const list = (onChoose) => (
    <ol onClick={onChoose}>
      {headings.map(({ id, label }) => (
        <li key={id}>
          {/* The label comes from our own text and is already escaped */}
          <a
            href={`#${id}`}
            aria-current={current === id ? 'location' : undefined}
            dangerouslySetInnerHTML={{ __html: label }}
          />
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <nav className="guide-contents" aria-label="In this article">
        <h2>
          <BrickIcon name="list" size={20} />
          In this article
        </h2>
        {list()}
      </nav>
      <details className="guide-contents guide-contents--small">
        <summary>
          <BrickIcon name="list" size={20} />
          In this article
        </summary>
        {/* It closes first, so the page does not move under the reader */}
        {list((e) => e.target.closest('a') && e.currentTarget.closest('details').removeAttribute('open'))}
      </details>
    </>
  );
};

export default GuideContents;
