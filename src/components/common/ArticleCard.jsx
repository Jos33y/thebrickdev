/**
 * ArticleCard - one guide or blog post in a list, with its drawing.
 * lead - the large one at the top of /guides and /blog.
 */

import { Link } from 'react-router-dom';
import BrickIcon from './BrickIcon';
import Drawing from './Drawing';
import { formatGuideDate, guidePath, isReleased, topicIcons } from '../../data/guides';

const ArticleCard = ({ guide, lead = false, heading = 'h2' }) => {
  const Heading = heading;

  return (
    <article className={lead ? 'article-card article-card--lead' : 'article-card'}>
      <Link to={guidePath(guide)}>
        <Drawing name={guide.slug} topic={guide.topic} />
        <div className="article-card__text">
          <p className="article-card__topic">
            <BrickIcon name={topicIcons[guide.topic]} size={20} />
            {guide.topic}
          </p>
          <Heading>{guide.title}</Heading>
          <p>{guide.description}</p>
          {lead && <time dateTime={guide.date}>{formatGuideDate(guide.date)}</time>}
          {import.meta.env.DEV && !isReleased(guide) && <em>Scheduled for {formatGuideDate(guide.date)}</em>}
        </div>
      </Link>
    </article>
  );
};

export default ArticleCard;
