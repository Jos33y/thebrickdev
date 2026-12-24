/**
 * Service page - one template for every page under /services/.
 * All content comes from src/data/services.js.
 */

import { Link } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import CTA from '../components/sections/CTA';
import { ArticleCard, ArrowRightIcon, BrickIcon, Drawing, MailIcon, WhatsAppIcon } from '../components/common';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { whatsappLink, mailLink } from '../lib/contactLinks';
import { serviceBySlug, servicePath } from '../data/services';
import { projectById, projectPath } from '../data/projects';
import { releasedGuides } from '../data/guides';

/** The project behind the service: its picture, what we did, and where to read more. */
const Proof = ({ proof }) => {
  const project = projectById[proof.project];
  const text = (
    <div>
      <h2 className="content-section__title">Work behind it</h2>
      <p>{proof.text}</p>
      {project && (
        <Link to={projectPath(project.id)} className="text-link">
          {proof.linkText}
          <ArrowRightIcon size={16} />
        </Link>
      )}
      {proof.more && (
        <ul className="service-proof__more">
          {proof.more.map((id) => (
            <li key={id}>
              <Link to={projectPath(id)}>
                <img src={projectById[id].screenshot} alt="" width="96" height="60" loading="lazy" />
                <span>
                  <strong>{projectById[id].name}</strong>
                  {projectById[id].category}
                </span>
                <ArrowRightIcon size={18} />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
  if (!project) return <div className="container">{text}</div>;

  return (
    <div className="container service-proof">
      <figure>
        <Link to={projectPath(project.id)} tabIndex={-1} aria-hidden="true">
          <img src={project.screenshot} alt="" width="1374" height="859" loading="lazy" />
        </Link>
        {project.screenshotNote && <figcaption>{project.screenshotNote}</figcaption>}
      </figure>
      {text}
    </div>
  );
};

const ServicePage = ({ service, now }) => {
  // Hidden services are not in serviceBySlug, so they are never linked
  const related = service.related.filter((slug) => serviceBySlug[slug]).slice(0, 2);
  const reads = releasedGuides(now).filter(
    (guide) => guide.service === service.slug || service.reads?.includes(guide.slug)
  );
  const isBuild = service.group === 'build';
  const relatedTitle = service.wide ? 'Need only one part of it?' : isBuild ? 'We also build' : 'Often done together';

  useDocumentTitle(service.metaTitle);

  return (
    <>
      <Header />

      <main className="content-page service-page">
        {/* Intro */}
        <section className="container content-hero">
          <Breadcrumbs
            items={[
              { name: 'Home', to: '/' },
              { name: 'Services', to: '/#services' },
              { name: service.name },
            ]}
          />
          <div className="content-hero__grid">
            <div>
              <h1 className="content-hero__title">{service.title}</h1>
              <p className="content-hero__intro">{service.intro}</p>
              <div className="content-hero__actions">
                <a href={whatsappLink(service.message)} className="btn btn-primary btn-lg">
                  <WhatsAppIcon size={20} />
                  Ask on WhatsApp
                </a>
                <a href={mailLink(service.name)} className="btn btn-secondary btn-lg">
                  <MailIcon size={20} />
                  Send an email
                </a>
              </div>
              {service.priceNote && <p className="content-hero__price">{service.priceNote}</p>}
            </div>
            <Drawing name={service.slug} />
          </div>

          <div className="fact-row">
            <h2>{service.panel.title}</h2>
            <dl className={service.panel.mono ? 'is-mono' : undefined}>
              {service.panel.rows.map((row) => (
                <div key={row.label}>
                  <dt>{row.label}</dt>
                  <dd>
                    {row.big && <strong>{row.big}</strong>}
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {service.permission && (
            <div className="permission-note">
              <h2>{service.permission.title}</h2>
              <p>{service.permission.text}</p>
            </div>
          )}
        </section>

        <section className="content-section content-section--alt">
          <Proof proof={service.proof} />
        </section>

        {/* What is included */}
        <section className="content-section">
          <div className="container">
            <h2 className="content-section__title">{service.includesTitle}</h2>
            <ul className="part-grid">
              {service.includes.map((item) => (
                <li key={item.title}>
                  <BrickIcon name={item.icon} size={40} />
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Extra explanation, where a service needs one */}
        {service.note && (
          <section className="content-section content-section--alt">
            <div className="container content-split">
              <h2 className="content-section__title">{service.note.title}</h2>
              <div className="content-prose">
                {service.note.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {service.note.bullets && (
                  <ul>
                    {service.note.bullets.map((bullet) => (
                      <li key={bullet.text}>
                        {bullet.text}{' '}
                        <a href={bullet.link.href} target="_blank" rel="noopener noreferrer">
                          {bullet.link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Steps. The last one is orange: that is when the customer has it. */}
        <section className={service.note ? 'content-section' : 'content-section content-section--alt'}>
          <div className="container">
            <h2 className="content-section__title">How it works</h2>
            <ol className="process-course process-course--four">
              {service.steps.map((step, index) => (
                <li key={step.title} className={index === service.steps.length - 1 ? 'is-launch' : undefined}>
                  <span aria-hidden="true">{index + 1}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={service.note ? 'content-section content-section--alt' : 'content-section'}>
          <div className="container content-split">
            <h2 className="content-section__title">Questions people ask</h2>
            <div className="faq-list">
              {service.faqs.map((faq) => (
                <details key={faq.q}>
                  <summary>{faq.q}</summary>
                  <p>{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <div className={service.note ? 'content-section' : 'content-section service-end'}>
          {reads.length > 0 && (
            <section className="container service-reads" aria-labelledby="reads-title">
              <h2 id="reads-title" className="content-section__title">
                {isBuild ? 'Read before you decide' : 'Do it yourself: our guides'}
              </h2>
              <div className="article-grid article-grid--rows">
                {reads.map((guide) => (
                  <ArticleCard key={guide.slug} guide={guide} heading="h3" />
                ))}
              </div>
            </section>
          )}

          {/* Related services */}
          <section className="container" aria-labelledby="related-title">
            <h2 id="related-title" className="service-related__title">
              {relatedTitle}
            </h2>
            <ul className="setup-list setup-list--pair">
              {related.map((slug) => (
                <li key={slug}>
                  <Link to={servicePath(slug)}>
                    <BrickIcon name={serviceBySlug[slug].icon} size={32} />
                    <span>
                      <strong>{serviceBySlug[slug].name}</strong>
                      <span>{serviceBySlug[slug].card}</span>
                    </span>
                    <ArrowRightIcon size={18} />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <CTA
          title={service.cta.title}
          description={service.cta.text}
          message={service.message}
          subject={service.name}
          action="Ask on WhatsApp"
        />
      </main>

      <Footer />
    </>
  );
};

export default ServicePage;
