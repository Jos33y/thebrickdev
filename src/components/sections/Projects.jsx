/**
 * Projects - three large, one for each kind of system we sell, and the rest in
 * a list. Everything comes from src/data/projects.js: a new project joins the
 * list by itself.
 */

import { Link } from 'react-router-dom';
import { ArrowRightIcon, ExternalLinkIcon } from '../common';
import { projects, projectById, projectPath } from '../../data/projects';

const LARGE = ['locappoint', 'cart-and-keep', 'toolvine'];

const LargeProject = ({ project, first }) => (
  <article className={first ? 'work-large work-large--first' : 'work-large'}>
    <Link to={projectPath(project.id)} className="work-large__picture" tabIndex={-1} aria-hidden="true">
      <img src={project.screenshot} alt="" width="1374" height="859" loading="lazy" />
    </Link>
    <div>
      <p className="work-large__kind">{project.category}</p>
      <h3>
        <Link to={projectPath(project.id)}>{project.name}</Link>
      </h3>
      <p>{project.description}</p>
      <ul className="brick-list">
        {project.outcomes.map((outcome) => (
          <li key={outcome}>{outcome}</li>
        ))}
      </ul>
      <p className="work-large__links">
        <Link to={projectPath(project.id)} className="text-link" aria-label={`How we built ${project.name}`}>
          How we built it
          <ArrowRightIcon size={16} />
        </Link>
        <a
          href={project.url}
          className="text-link"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open the ${project.name} website`}
        >
          Open the site
          <ExternalLinkIcon size={16} />
        </a>
      </p>
    </div>
  </article>
);

const Projects = () => (
  <section className="content-section content-section--alt" id="work">
    <div className="container">
      <div className="section-intro">
        <h2>Work you can open and check</h2>
        <p>Visit the live ones, and read how each was built.</p>
      </div>

      <div className="work-grid">
        {LARGE.map((id, index) => (
          <LargeProject key={id} project={projectById[id]} first={index === 0} />
        ))}
      </div>

      <h3 className="work-more">More work</h3>
      <ul className="work-list">
        {projects
          .filter((project) => !LARGE.includes(project.id))
          .map((project) => (
            <li key={project.id}>
              <Link to={projectPath(project.id)}>
                <img src={project.screenshot} alt="" width="120" height="75" loading="lazy" />
                <strong>{project.name}</strong>
                <span className="work-list__text">{project.outcomes[0]}</span>
                <span className="work-list__kind">
                  {project.category}
                  {project.status === 'development' && ', in development'}
                </span>
                <ArrowRightIcon size={18} />
              </Link>
            </li>
          ))}
      </ul>
    </div>
  </section>
);

export default Projects;
