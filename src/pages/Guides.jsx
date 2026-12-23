/**
 * List page for /guides and /blog
 * Content comes from src/data/guides.js. Only released entries are listed.
 * now - fixed at build time, so each release day has its own page.
 */

import { useState } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import CTA from '../components/sections/CTA';
import { ArticleCard, BrickIcon } from '../components/common';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { releasedGuides, topicIcons } from '../data/guides';

const Guides = ({ now, section }) => {
  const [chosen, setChosen] = useState(null);
  const all = releasedGuides(import.meta.env.DEV ? Infinity : now, section);
  const topics = Object.keys(topicIcons).filter((topic) => all.some((guide) => guide.topic === topic));
  // Going from the guides to the blog keeps this page open: a topic that is not here means "all".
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
              <button type="button" aria-pressed={!topic} onClick={() => setChosen(null)}>
                <BrickIcon name="all" size={20} />
                All
                <span>{all.length}</span>
              </button>
              {topics.map((name) => (
                <button key={name} type="button" aria-pressed={topic === name} onClick={() => setChosen(name)}>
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
