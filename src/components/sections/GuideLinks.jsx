/**
 * Guides and blog posts on the home, service and project pages.
 * Only shows what is out. Renders nothing if the list is empty.
 */

import { ArticleCard } from '../common';

const GuideLinks = ({ id = 'guides', title, items, children }) => {
  if (items.length === 0) return null;

  return (
    <section className="container guide-links" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="content-section__title">
        {title}
      </h2>
      <div className="article-grid">
        {items.map((guide) => (
          <ArticleCard key={guide.slug} guide={guide} heading="h3" />
        ))}
      </div>
      {children}
    </section>
  );
};

export default GuideLinks;
