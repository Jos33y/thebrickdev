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
import { ArrowRightIcon, BrickIcon, Drawing, ExternalLinkIcon, WhatsAppIcon } from '../components/common';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { whatsappLink } from '../lib/contactLinks';
import { stats } from '../data/portfolio';
import { principles, shownWork, skillGroups, certificates } from '../data/about';
import { projectById, projectPath } from '../data/projects';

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
                <WhatsAppIcon size={20} />
                Talk to Joseph
              </a>
              <a href="/cv" className="btn btn-secondary btn-lg" target="_blank" rel="noopener noreferrer">
                <BrickIcon name="agreed" size={20} />
                Read my CV
              </a>
            </div>
            <dl className="about-stats">
              <div>
                <dt>Years of experience</dt>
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
            <div className="promise-grid">
              {principles.map((item) => (
                <div key={item.title}>
                  <BrickIcon name={item.icon} size={48} />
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
                  <Drawing name={group.drawing} />
                  <div>
                    <h3>{group.title}</h3>
                    <p>{group.text}</p>
                    <ul className="skill-row__tools">
                      {group.tools.map((tool) => (
                        <li key={tool}>{tool}</li>
                      ))}
                    </ul>
                    <Link to={group.link.to} className="text-link">
                      {group.link.label}
                      <ArrowRightIcon size={14} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Work anyone can open */}
        <section className="content-section content-section--alt about-work">
          <div className="container">
            <h2 className="content-section__title">Open the work yourself</h2>
            <ul>
              {shownWork.map((id) => projectById[id]).map((project) => (
                <li key={project.id}>
                  <Link to={projectPath(project.id)}>
                    <img src={project.screenshot} alt="" width="1280" height="800" loading="lazy" />
                    <strong>{project.name}</strong>
                    <span>{project.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link to="/#work" className="text-link">
              See all the work
              <ArrowRightIcon size={16} />
            </Link>
          </div>
        </section>

        {/* Certificates and company details */}
        <section className="content-section">
          <div className="container about-records">
            <div>
              <h2 className="content-section__title">Certificates and education</h2>
              <ul className="record-list">
                {certificates.map((certificate) => (
                  <li key={certificate.id}>
                    <BrickIcon name="certificate" size={28} />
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
                  <BrickIcon name="school" size={28} />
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
                  <dt>
                    <BrickIcon name="company" size={20} />
                    Registered
                  </dt>
                  <dd>
                    The Brick Dev Studios, BN 8617842, Corporate Affairs Commission of Nigeria, 18 July
                    2025
                  </dd>
                </div>
                <div>
                  <dt>
                    <BrickIcon name="found" size={20} />
                    Address
                  </dt>
                  <dd>
                    6 Funmilayo Awodiya Close, Ige Estate, Ajasa/Amikanle, Lagos, Nigeria
                  </dd>
                </div>
                <div>
                  <dt>
                    <BrickIcon name="phone" size={20} />
                    Phone
                  </dt>
                  <dd>
                    <a href="tel:+2347037344408">+234 703 734 4408</a>
                  </dd>
                </div>
                <div>
                  <dt>
                    <BrickIcon name="start" size={20} />
                    New projects
                  </dt>
                  <dd>
                    <a href="mailto:hello@thebrickdev.com">hello@thebrickdev.com</a>
                  </dd>
                </div>
                <div>
                  <dt>
                    <BrickIcon name="invoice" size={20} />
                    Billing
                  </dt>
                  <dd>
                    <a href="mailto:billing@thebrickdev.com">billing@thebrickdev.com</a>
                  </dd>
                </div>
                <div>
                  <dt>
                    <BrickIcon name="lock" size={20} />
                    Privacy
                  </dt>
                  <dd>
                    <a href="mailto:privacy@thebrickdev.com">privacy@thebrickdev.com</a>
                  </dd>
                </div>
                <div>
                  <dt>
                    <BrickIcon name="law" size={20} />
                    Governing law
                  </dt>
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
          action="Write to Joseph"
        />
      </main>

      <Footer />
    </>
  );
};

export default About;
