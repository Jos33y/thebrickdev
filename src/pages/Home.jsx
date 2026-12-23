/**
 * Home page
 * Order: what we do, proof, what you can buy, what it costs, how it goes, advice.
 */

import { Link } from 'react-router-dom';
import { Header, Footer } from '../components/layout';
import { ArticleCard, ArrowRightIcon } from '../components/common';
import { Hero, Services, Projects, Pricing, Process, CTA } from '../components/sections';
import { releasedGuides, sections } from '../data/guides';

const Home = ({ now }) => (
  <>
    <Header />

    <main>
      <Hero />
      <Projects />
      <Services />
      <Pricing />
      <Process />

      <section className="container home-reads" aria-labelledby="reads-title">
        <h2 id="reads-title" className="content-section__title">
          Advice you can use without hiring us
        </h2>
        {Object.values(sections).map((section) => (
          <div key={section.path}>
            <h3>{section.name}</h3>
            <div className="article-grid article-grid--rows">
              {releasedGuides(now, section)
                .slice(0, 3)
                .map((guide) => (
                  <ArticleCard key={guide.slug} guide={guide} heading="h4" />
                ))}
            </div>
            <Link to={section.path} className="text-link">
              {section.path === '/blog' ? 'Read the blog' : 'See all guides'}
              <ArrowRightIcon size={16} />
            </Link>
          </div>
        ))}
      </section>

      <CTA />
    </main>

    <Footer />
  </>
);

export default Home;
