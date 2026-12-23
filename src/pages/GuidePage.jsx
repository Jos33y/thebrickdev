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
import GuideContents from '../components/sections/GuideContents';
import GuideLinks from '../components/sections/GuideLinks';
import { ArrowRightIcon, BrickIcon, Drawing } from '../components/common';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { getGuideBody, liveLinks, loadGuideBody } from '../lib/guideBodies';
import { formatGuideDate, isReleased, relatedGuides, sectionOf } from '../data/guides';
import { projectById, projectPath } from '../data/projects';
import { serviceBySlug, servicePath } from '../data/services';

/** 200 words a minute, tags left out. */
const readingMinutes = (html) => Math.max(1, Math.round(html.replace(/<[^>]+>/g, ' ').split(/\s+/).length / 200));

const GuidePage = ({ guide, now }) => {
  const section = sectionOf(guide);
  const [, setLoaded] = useState(null);
  const html = liveLinks(getGuideBody(guide.slug), now);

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
  if (!import.meta.env.SSR && !import.meta.env.DEV && !isReleased(guide, now)) {
    return <Navigate to={section.path} replace />;
  }

  const service = guide.service ? serviceBySlug[guide.service] : null;
  const project = guide.project ? projectById[guide.project] : null;
  const more = relatedGuides(guide, now, 3);

  return (
    <>
      <Header />

      <main className="content-page">
        <article>
          <header className="container guide-hero">
            <div>
              <Breadcrumbs
                items={[{ name: 'Home', to: '/' }, { name: section.name, to: section.path }, { name: guide.topic }]}
              />
              <h1>{guide.title}</h1>
              <div className="guide-byline">
                <img src="/joseph-lagbalu-small.webp" alt="" width="48" height="48" />
                <p>
                  <Link to="/about">Joseph Lagbalu</Link>
                  <span>
                    <time dateTime={guide.date}>{formatGuideDate(guide.date)}</time>
                    {guide.updated && <>, updated {formatGuideDate(guide.updated)}</>}
                  </span>
                </p>
                {html && (
                  <p className="guide-byline__time">
                    <BrickIcon name="clock" size={20} />
                    {readingMinutes(html)} min read
                  </p>
                )}
              </div>
            </div>
            <Drawing name={guide.slug} topic={guide.topic} />
          </header>

          <div className="container guide-layout">
            <div
              className="content-prose guide__body"
              data-guide={guide.slug}
              aria-busy={!html}
              dangerouslySetInnerHTML={{ __html: html ?? '' }}
            />

            <aside className="guide-side">
              <GuideContents html={html} />
              {service && (
                <Link to={servicePath(service.slug)} className="guide-side__service">
                  <strong>{service.name}</strong>
                  <span>{service.card}</span>
                  <em>
                    See the service
                    <ArrowRightIcon size={16} />
                  </em>
                </Link>
              )}
            </aside>
          </div>
        </article>

        {project && (
          <section className="container guide-work" aria-labelledby="work-title">
            <img src={project.screenshot} alt="" width="1280" height="800" loading="lazy" />
            <div>
              <h2 id="work-title">We built this: {project.name}</h2>
              <p>{project.description}</p>
              <Link to={projectPath(project.id)} className="text-link">
                See how it was built
                <ArrowRightIcon size={16} />
              </Link>
            </div>
          </section>
        )}

        <GuideLinks id="next" title="Read next" items={more} />

        <CTA />
      </main>

      <Footer />
    </>
  );
};

export default GuidePage;
