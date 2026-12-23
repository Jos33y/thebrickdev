/**
 * Links to guides and blog posts, used on the home, service and project pages.
 * Only shows what is out. Renders nothing if the list is empty.
 */

import { Link } from 'react-router-dom';
import { guidePath } from '../../data/guides';

const GuideLinks = ({ id = 'guides', title, items, children }) => {
  if (items.length === 0) return null;

  return (
    <section className="container related-links" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{title}</h2>
      <ul>
        {items.map((guide) => (
          <li key={guide.slug}>
            <Link to={guidePath(guide)}>
              <strong>{guide.title}</strong>
              <span>{guide.description}</span>
            </Link>
          </li>
        ))}
      </ul>
      {children}
    </section>
  );
};

export default GuideLinks;
