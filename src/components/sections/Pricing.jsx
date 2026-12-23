/**
 * Pricing - one table with three sizes of project, and how it is paid.
 * The numbers come from src/data/portfolio.js.
 */

import { Link } from 'react-router-dom';
import { BrickIcon } from '../common';
import { paymentStages, pricing } from '../../data/portfolio';

/** One, two or three courses: the size of the project. */
const Size = ({ courses }) => (
  <svg className="price-size" width="96" height="60" viewBox="0 0 96 60" aria-hidden="true">
    {Array.from({ length: courses }, (_, row) => {
      const y = 44 - row * 20;
      const split = row % 2 ? 30 : 58;
      const top = row === courses - 1;
      return (
        <g key={row}>
          <rect x="0" y={y} width={split} height="16" rx="3" className={top ? 'price-size__top' : undefined} />
          <rect x={split + 4} y={y} width={92 - split} height="16" rx="3" />
        </g>
      );
    })}
  </svg>
);

const Pricing = () => (
  <section className="content-section content-section--alt" id="pricing">
    <div className="container">
      <div className="section-intro">
        <h2>Prices before you ask</h2>
        <p>This is where most projects start. You get a fixed price in writing before any work begins.</p>
      </div>

      <div className="price-table">
        {pricing.map((tier, index) => (
          <article key={tier.id}>
            <Size courses={index + 1} />
            <div>
              <h3>{tier.name}</h3>
              <p>{tier.description}</p>
            </div>
            <p className="price-table__price">
              <span>From</span> {tier.price}
            </p>
            <p className="price-table__time">
              <BrickIcon name="clock" size={20} />
              {tier.timeline}
            </p>
            <ul className="brick-list">
              {tier.includes.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <p className="price-note">
        Larger platforms are priced on their own, up to $50,000 and above. New businesses can start with the{' '}
        <Link to="/services/small-business-branding-package">launch package at $1,200</Link>, and{' '}
        <Link to="/services/email-security">email security</Link> starts from $149.
      </p>

      <div className="pay-stages">
        <h3>You pay in three stages</h3>
        <p>
          The second and third payments wait until you can see the work. On a $3,500 project, you start with
          $1,400.
        </p>
        <ol>
          {paymentStages.map((stage) => (
            <li key={stage.title}>
              <strong>{stage.share}%</strong>
              <span>{stage.title}</span>
              <p>{stage.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  </section>
);

export default Pricing;
