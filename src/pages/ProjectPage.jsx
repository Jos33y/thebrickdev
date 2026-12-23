/**
 * Project page - one template for every page under /projects/.
 * All content comes from src/data/projects.js.
 */

import { Link } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import CTA from '../components/sections/CTA';
import GuideLinks from '../components/sections/GuideLinks';
import { releasedGuides } from '../data/guides';
import { ExternalLinkIcon } from '../components/common';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { projectById, projectPath } from '../data/projects';
import { serviceBySlug, servicePath } from '../data/services';

const ProjectPage = ({ project, now }) => {
  const { page } = project;
  const service = page.service ? serviceBySlug[page.service] : null;

  useDocumentTitle(page.metaTitle);

  return (
    <>
      <Header />

      <main className="content-page">
        <section className="container content-hero">
          <Breadcrumbs
            items={[
              { name: 'Home', to: '/' },
              { name: 'Work', to: '/#work' },
              { name: project.name },
            ]}
          />
          <h1 className="content-hero__title content-hero__title--wide">{page.title}</h1>
          <p className="content-hero__intro">{page.intro}</p>
          {project.url && (
            <div className="content-hero__actions">
              <a href={project.url} className="btn btn-primary btn-lg" target="_blank" rel="noopener noreferrer">
                Visit {project.url.replace('https://', '')}
                <ExternalLinkIcon size={16} />
              </a>
            </div>
          )}

          <dl className="project-facts">
            {page.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>

          <figure className="project-shot">
            <img src={project.screenshot} alt={`${project.name}, main screen`} width="1374" height="859" />
            {project.screenshotNote && <figcaption>{project.screenshotNote}</figcaption>}
          </figure>
        </section>

        <section className="content-section content-section--alt">
          <div className="container content-split">
            <h2 className="content-section__title">What was needed</h2>
            <div className="content-prose">
              {page.problem.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section">
          <div className="container">
            <h2 className="content-section__title">What we built</h2>
            <div className="include-grid">
              {page.built.map((item) => (
                <div key={item.title} className="include-item">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {page.care && (
          <section className="content-section content-section--alt">
            <div className="container content-split">
              <h2 className="content-section__title">{page.care.title}</h2>
              <div className="content-prose">
                <ul>
                  {page.care.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )}

        <section className="container project-stack" aria-labelledby="stack-title">
          <h2 id="stack-title">Built with</h2>
          <ul>
            {project.techStack.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
          {service && (
            <p>
              Need something similar? See{' '}
              <Link to={servicePath(service.slug)}>{service.name}</Link>.
            </p>
          )}
        </section>

        <GuideLinks
          title="Read before you build something like this"
          items={releasedGuides(now).filter((guide) => guide.project === project.id)}
        />

        <section className="container related-links" aria-labelledby="related-title">
          <h2 id="related-title">More of our work</h2>
          <ul>
            {page.related.map((id) => (
              <li key={id}>
                <Link to={projectPath(id)}>
                  <strong>{projectById[id].name}</strong>
                  <span>{projectById[id].description}</span>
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

export default ProjectPage;
