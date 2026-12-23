/**
 * List page for /guides and /blog
 * Content comes from src/data/guides.js. Only released entries are listed.
 * now - fixed at build time, so each release day has its own page.
 */

import { Link } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import CTA from '../components/sections/CTA';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { formatGuideDate, guidePath, isReleased, releasedGuides } from '../data/guides';

const Guides = ({ now, section }) => {
  const visible = releasedGuides(import.meta.env.DEV ? Infinity : now, section);

  useDocumentTitle(section.metaTitle);

  return (
    <>
      <Header />

      <main className="content-page">
        <section className="container content-hero guides-hero">
          <Breadcrumbs items={[{ name: 'Home', to: '/' }, { name: section.name }]} />
          <h1 className="content-hero__title">{section.heading}</h1>
          <p className="content-hero__intro">
            {section.intro}
          </p>
        </section>

        <section className="container guide-list" aria-label={section.name}>
          {visible.length === 0 && <p>The first one is on its way.</p>}
          <ul>
            {visible.map((guide) => (
              <li key={guide.slug}>
                <Link to={guidePath(guide)}>
                  <span className="guide-list__meta">
                    {guide.topic}
                    <time dateTime={guide.date}>{formatGuideDate(guide.date)}</time>
                    {import.meta.env.DEV && !isReleased(guide) && <em>Scheduled</em>}
                  </span>
                  <h2>{guide.title}</h2>
                  <p>{guide.description}</p>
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

export default Guides;
