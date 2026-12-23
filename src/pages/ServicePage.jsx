/**
 * Service page - one template for every page under /services/.
 * All content comes from src/data/services.js.
 */

import { Link } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import CTA from '../components/sections/CTA';
import GuideLinks from '../components/sections/GuideLinks';
import { ArrowRightIcon } from '../components/common';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { whatsappLink, mailLink } from '../lib/contactLinks';
import { serviceBySlug, servicePath } from '../data/services';
import { projectById, projectPath } from '../data/projects';
import { releasedGuides } from '../data/guides';

const ServicePage = ({ service, now }) => {
  // Hidden services are not in serviceBySlug, so they are never linked
  const related = service.related.filter((slug) => serviceBySlug[slug]).slice(0, 2);

  useDocumentTitle(service.metaTitle);

  return (
    <>
      <Header />

      <main className="content-page">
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
                  Ask on WhatsApp
                  <ArrowRightIcon size={18} />
                </a>
                <a href={mailLink(service.name)} className="btn btn-secondary btn-lg">
                  Send an email
                </a>
              </div>
              {service.priceNote && <p className="content-hero__price">{service.priceNote}</p>}
            </div>

            <aside className="fact-panel" aria-labelledby="panel-title">
              <h2 className="fact-panel__title" id="panel-title">{service.panel.title}</h2>
              <dl className={service.panel.mono ? 'fact-panel__rows is-mono' : 'fact-panel__rows'}>
                {service.panel.rows.map((row) => (
                  <div key={row.label}>
                    <dt>{row.label}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>

          {service.permission && (
            <div className="permission-note">
              <h2>{service.permission.title}</h2>
              <p>{service.permission.text}</p>
            </div>
          )}
        </section>

        {/* What is included */}
        <section className="content-section content-section--alt">
          <div className="container">
            <h2 className="content-section__title">{service.includesTitle}</h2>
            <div className="include-grid">
              {service.includes.map((item) => (
                <div key={item.title} className="include-item">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Extra explanation, where a service needs one */}
        {service.note && (
          <section className="content-section">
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

        {/* Steps */}
        <section className={service.note ? 'content-section content-section--alt' : 'content-section'}>
          <div className="container">
            <h2 className="content-section__title">How it works</h2>
            <ol className="step-list">
              {service.steps.map((step) => (
                <li key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Proof and questions */}
        <section className={service.note ? 'content-section' : 'content-section content-section--alt'}>
          <div className="container content-split">
            <div>
              <h2 className="content-section__title">Work behind it</h2>
              <div className="content-prose">
                <p>{service.proof.text}</p>
                {service.proof.project && (
                  <p>
                    <Link to={projectPath(service.proof.project)}>{service.proof.linkText}</Link>
                  </p>
                )}
                {service.proof.more?.map((id) => (
                  <p key={id}>
                    <Link to={projectPath(id)}>See the {projectById[id].name} project</Link>
                  </p>
                ))}
              </div>
            </div>
            <div>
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
          </div>
        </section>

        <GuideLinks
          title={service.group === 'build' ? 'Read before you decide' : 'Do it yourself: our guides'}
          items={releasedGuides(now).filter(
            (guide) => guide.service === service.slug || service.reads?.includes(guide.slug)
          )}
        />

        {/* Related services */}
        <section className="container related-links" aria-labelledby="related-title">
          <h2 id="related-title">{service.group === 'build' ? 'We also build' : 'Often done together'}</h2>
          <ul>
            {related.map((slug) => (
              <li key={slug}>
                <Link to={servicePath(slug)}>
                  <strong>{serviceBySlug[slug].name}</strong>
                  <span>{serviceBySlug[slug].card}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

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
