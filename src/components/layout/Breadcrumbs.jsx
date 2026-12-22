/**
 * Breadcrumbs - "Home / Services / This page"
 * items: [{ name, to?, href? }]. The last item is the current page.
 */

import { Link } from 'react-router-dom';

const Breadcrumbs = ({ items }) => (
  <nav className="breadcrumbs" aria-label="Breadcrumb">
    <ol>
      {items.map((item, index) => (
        <li key={item.name}>
          {index === items.length - 1 ? (
            <span aria-current="page">{item.name}</span>
          ) : (
            <Link to={item.to}>{item.name}</Link>
          )}
        </li>
      ))}
    </ol>
  </nav>
);

export default Breadcrumbs;
