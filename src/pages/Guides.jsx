/**
 * List page for /guides and /blog
 * Content comes from src/data/guides.js. Only released entries are listed.
 * now - fixed at build time, so each release day has its own page.
 */

import { useLocation, useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import CTA from '../components/sections/CTA';
import { ArticleCard, BrickIcon } from '../components/common';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { releasedGuides, topicIcons } from '../data/guides';

const Guides = ({ now, section }) => {
  // The topic is kept with the page in the browser history, so the back button returns to it.
  const chosen = useLocation().state?.topic;
  const navigate = useNavigate();
  const choose = (name) => navigate('.', { replace: true, state: { topic: name } });
  const all = releasedGuides(import.meta.env.DEV ? Infinity : now, section);
  const topics = Object.keys(topicIcons).filter((topic) => all.some((guide) => guide.topic === topic));
  const topic = topics.includes(chosen) ? chosen : null;
  const shown = topic ? all.filter((guide) => guide.topic === topic) : all;
  const [lead, ...rest] = topic ? [null, ...shown] : shown;

  useDocumentTitle(section.metaTitle);

  return (
    <>
      <Header />

      <main className="content-page">
        <section className="container library-hero">
          <Breadcrumbs items={[{ name: 'Home', to: '/' }, { name: section.name }]} />
          <h1>{section.heading}</h1>
          <p className="content-hero__intro">{section.intro}</p>
        </section>

        <section className="container library" aria-label={section.name}>
          {topics.length > 1 && (
            <div className="topic-filter" role="group" aria-label="Show one topic">
              <button type="button" aria-pressed={!topic} onClick={() => choose(null)}>
                <BrickIcon name="all" size={20} />
                All
                <span>{all.length}</span>
              </button>
              {topics.map((name) => (
                <button key={name} type="button" aria-pressed={topic === name} onClick={() => choose(name)}>
                  <BrickIcon name={topicIcons[name]} size={20} />
                  {name}
                  <span>{all.filter((guide) => guide.topic === name).length}</span>
                </button>
              ))}
            </div>
          )}

          {all.length === 0 && <p>The first one is on its way.</p>}
          {lead && <ArticleCard guide={lead} lead />}
          <div className="article-grid">
            {rest.map((guide) => (
              <ArticleCard key={guide.slug} guide={guide} />
            ))}
          </div>
        </section>

        <CTA />
      </main>

      <Footer />
    </>
  );
};

export default Guides;
