/**
 * One template for every page under /guides/ and /blog/.
 * Details come from src/data/guides.js, text from src/content/guides/<slug>.md
 */

import { useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import CTA from '../components/sections/CTA';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { getGuideBody, loadGuideBody } from '../lib/guideBodies';
import { formatGuideDate, guidePath, isReleased, releasedGuides, releaseTime, sectionOf } from '../data/guides';
import { projectById, projectPath } from '../data/projects';
import { serviceBySlug, servicePath } from '../data/services';

const GuidePage = ({ guide }) => {
  const section = sectionOf(guide);
  const [, setLoaded] = useState(null);
  const html = getGuideBody(guide.slug);

  useDocumentTitle(guide.metaTitle);

  useEffect(() => {
    if (html) return undefined;
    let open = true;
    loadGuideBody(guide.slug)
      .then(() => open && setLoaded(guide.slug))
      // A new deploy can remove the old file: load the page from the server.
      .catch(() => open && window.location.reload());
    return () => {
      open = false;
    };
  }, [guide.slug, html]);

  // Not out yet: the server answers 404, and the browser goes to the list.
  if (!import.meta.env.SSR && !import.meta.env.DEV && !isReleased(guide)) {
    return <Navigate to={section.path} replace />;
  }

  const service = guide.service ? serviceBySlug[guide.service] : null;
  const project = guide.project ? projectById[guide.project] : null;
  // Guides that were already out on this guide's day, so the page never links ahead.
  const more = releasedGuides(releaseTime(guide), section)
    .filter((other) => other.slug !== guide.slug)
    .slice(0, 2);

  return (
    <>
      <Header />

      <main className="content-page">
        <article className="container guide">
          <Breadcrumbs
            items={[{ name: 'Home', to: '/' }, { name: section.name, to: section.path }, { name: guide.topic }]}
          />
          <h1 className="content-hero__title guide__title">{guide.title}</h1>
          <p className="guide__byline">
            <span>
              By <Link to="/about">Joseph Lagbalu</Link>, software engineer
            </span>
            <time dateTime={guide.date}>{formatGuideDate(guide.date)}</time>
            {guide.updated && <span>Updated {formatGuideDate(guide.updated)}</span>}
          </p>

          <div
            className="content-prose guide__body"
            data-guide={guide.slug}
            aria-busy={!html}
            dangerouslySetInnerHTML={{ __html: html ?? '' }}
          />
        </article>

        <section className="container related-links" aria-labelledby="next-title">
          <h2 id="next-title">Read next</h2>
          <ul>
            {service && (
              <li>
                <Link to={servicePath(service.slug)}>
                  <strong>{service.name}</strong>
                  <span>{service.card}</span>
                </Link>
              </li>
            )}
            {project && (
              <li>
                <Link to={projectPath(project.id)}>
                  <strong>Our work: {project.name}</strong>
                  <span>{project.description}</span>
                </Link>
              </li>
            )}
            {more.map((other) => (
              <li key={other.slug}>
                <Link to={guidePath(other)}>
                  <strong>{other.title}</strong>
                  <span>{other.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <CTA />
      </main>

      <Footer />
    </>
  );
};

export default GuidePage;
