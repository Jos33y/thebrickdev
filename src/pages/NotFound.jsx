/**
 * Shown for an address that does not exist. The server answers 404.
 */

import { Link } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import { ArrowRightIcon, Drawing } from '../components/common';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const NotFound = () => {
  useDocumentTitle('Page not found | The Brick Dev Studios');

  return (
    <>
      <Header />

      <main className="content-page">
        <section className="container not-found">
          <div>
            <h1>This page is not here</h1>
            <p>The address may have a typing mistake, or the page has moved.</p>
            <Link to="/" className="btn btn-secondary btn-lg">
              Go to the home page
            </Link>
            <ul>
              {[
                ['/#work', 'See our work'],
                ['/#services', 'See our services'],
                ['/guides', 'Read the guides'],
              ].map(([to, label]) => (
                <li key={to}>
                  <Link to={to} className="text-link">
                    {label}
                    <ArrowRightIcon size={16} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <Drawing name="not-found" />
        </section>
      </main>

      <Footer />
    </>
  );
};

export default NotFound;
