/**
 * Home Page - Main portfolio landing page
 * Assembles all sections in order
 */

import { Header, Footer } from '../components/layout';
import {
  Hero,
  Services,
  Projects,
  Pricing,
  Process,
  CTA
} from '../components/sections';
import GuideLinks from '../components/sections/GuideLinks';
import { Link } from 'react-router-dom';
import { releasedGuides, sections } from '../data/guides';

const Home = ({ now }) => {
  const latest = Object.values(sections).flatMap((section) => releasedGuides(now, section).slice(0, 3));

  return (
    <>
      <Header />
      
      <main>
        <Hero />
        <Services />
        <Projects />
        <Pricing />
        <Process />
        <GuideLinks title="Advice you can use without hiring us" items={latest}>
          <p className="guide-links__all">
            See <Link to="/guides">all guides</Link> and <Link to="/blog">the blog</Link>.
          </p>
        </GuideLinks>
        <CTA />
      </main>
      
      <Footer />
    </>
  );
};

export default Home;
