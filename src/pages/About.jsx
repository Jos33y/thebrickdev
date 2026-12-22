/**
 * About page
 *
 * The company details at the bottom (registration, address, phone, governing
 * law) are required by the Flutterwave compliance review (24 July 2026).
 * Do not remove them.
 */

import { Link } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import CTA from '../components/sections/CTA';
import { ArrowRightIcon, ExternalLinkIcon } from '../components/common';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { whatsappLink } from '../lib/contactLinks';
import { stats } from '../data/portfolio';
import { principles, skillGroups, certificates } from '../data/about';

const About = () => {
  useDocumentTitle('About Joseph Lagbalu and the studio | The Brick Dev Studios');

  return (
    <>
      <Header />

      <main className="content-page about-page">
        {/* Intro */}
        <section className="container about-hero">
          <div className="about-hero__text">
            <h1 className="content-hero__title">You work with the person who builds it</h1>
            <p className="content-hero__intro">
              I am Joseph Lagbalu, founder of The Brick Dev Studios in Lagos, Nigeria. I lead every
              project myself, from the first call to the live system, so nothing gets lost between a
              salesperson and a developer.
            </p>
            <p className="content-hero__intro">
              We build the software a business runs on: portals, online shops, booking platforms and
              payment systems, for clients in Nigeria, the UK, the US, the UAE and the EU.
            </p>
            <div className="content-hero__actions">
              <a
                href={whatsappLink("Hello Joseph, I would like to talk about a project.")}
                className="btn btn-primary btn-lg"
              >
                Talk to Joseph
                <ArrowRightIcon size={18} />
              </a>
              <a href="/cv" className="btn btn-secondary btn-lg" target="_blank" rel="noopener noreferrer">
                Read my CV
              </a>
            </div>
            <dl className="about-stats">
              <div>
                <dt>Years</dt>
                <dd>{stats.yearsExperience}</dd>
              </div>
              <div>
                <dt>Projects</dt>
                <dd>{stats.completedProjects}</dd>
              </div>
              <div>
                <dt>Clients</dt>
                <dd>{stats.happyClients}</dd>
              </div>
            </dl>
          </div>

          <img
            className="about-hero__portrait"
            src="/joseph-lagbalu.webp"
            alt="Illustrated portrait of Joseph Lagbalu in a dark hoodie"
            width="750"
            height="1014"
          />
        </section>

        {/* How we work */}
        <section className="content-section content-section--alt">
          <div className="container">
            <h2 className="content-section__title">What you can expect</h2>
            <div className="include-grid">
              {principles.map((item) => (
                <div key={item.title} className="include-item">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills */}
        <section className="content-section" id="skills">
          <div className="container">
            <h2 className="content-section__title">What we are good at</h2>
            <div className="skill-list">
              {skillGroups.map((group) => (
                <article key={group.title} className="skill-row">
                  <h3>{group.title}</h3>
                  <div>
                    <p>{group.text}</p>
                    <ul className="skill-row__tools">
                      {group.tools.map((tool) => (
                        <li key={tool}>{tool}</li>
                      ))}
                    </ul>
                    <Link to={group.link.to} className="skill-row__link">
                      {group.link.label}
                      <ArrowRightIcon size={14} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Certificates and company details */}
        <section className="content-section content-section--alt">
          <div className="container about-records">
            <div>
              <h2 className="content-section__title">Certificates and education</h2>
              <ul className="record-list">
                {certificates.map((certificate) => (
                  <li key={certificate.id}>
                    <div>
                      <strong>{certificate.name}</strong>
                      <span>
                        {certificate.issuer}, {certificate.date}
                      </span>
                    </div>
                    <a
                      href={certificate.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Verify: ${certificate.name}`}
                    >
                      Verify
                      <ExternalLinkIcon size={14} />
                    </a>
                  </li>
                ))}
                <li>
                  <div>
                    <strong>BSc Computer Science</strong>
                    <span>Kwara State University, Nigeria, 2022</span>
                  </div>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="content-section__title">Company details</h2>
              <dl className="company-list">
                <div>
                  <dt>Registered</dt>
                  <dd>
                    The Brick Dev Studios, BN 8617842, Corporate Affairs Commission of Nigeria, 18 July
                    2025
                  </dd>
                </div>
                <div>
                  <dt>Address</dt>
                  <dd>
                    6 Funmilayo Awodiya Close, Ige Estate, Ajasa/Amikanle, Lagos, Nigeria
                  </dd>
                </div>
                <div>
                  <dt>Phone</dt>
                  <dd>
                    <a href="tel:+2347037344408">+234 703 734 4408</a>
                  </dd>
                </div>
                <div>
                  <dt>New projects</dt>
                  <dd>
                    <a href="mailto:hello@thebrickdev.com">hello@thebrickdev.com</a>
                  </dd>
                </div>
                <div>
                  <dt>Billing</dt>
                  <dd>
                    <a href="mailto:billing@thebrickdev.com">billing@thebrickdev.com</a>
                  </dd>
                </div>
                <div>
                  <dt>Privacy</dt>
                  <dd>
                    <a href="mailto:privacy@thebrickdev.com">privacy@thebrickdev.com</a>
                  </dd>
                </div>
                <div>
                  <dt>Law</dt>
                  <dd>
                    Laws of the Federal Republic of Nigeria, with disputes resolved in the courts of
                    Lagos State
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        <CTA
          title="Tell me what is slowing you down"
          description="Describe it in your own words. You get an honest answer on whether software would fix it."
          message="Hello Joseph, I would like to talk about a project."
          action="Talk to Joseph"
        />
      </main>

      <Footer />
    </>
  );
};

export default About;
