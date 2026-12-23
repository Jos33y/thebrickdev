/**
 * Services - the three systems, the launch package, the setup jobs, and what
 * else we build. Names, prices and icons come from src/data/services.js.
 */

import { Link } from 'react-router-dom';
import { ArrowRightIcon, BrickIcon } from '../common';
import { buildServices, setupServices, servicePath } from '../../data/services';

const alsoBuilt = [
  { title: 'Business websites', text: 'Fast pages that explain what you do and bring you enquiries.' },
  { title: 'Mobile and desktop apps', text: 'Android, Windows and Chrome, on the same account as your website.' },
  { title: 'Payments', text: 'Checkout, wallets, payouts and records that agree to the last cent.' },
  { title: 'Connections', text: 'Your systems joined, so nobody copies between them by hand.' },
  { title: 'First versions', text: 'The smallest version of a new product that customers can use and pay for.' },
  { title: 'Blockchain and Web3', text: 'Smart contracts and wallets, where a project truly needs them.' },
];

const formatPrice = ({ price, fixedPrice }) => `${fixedPrice ? '' : 'From '}$${price.toLocaleString('en-US')}`;

const systems = buildServices.filter((service) => !service.wide);
const launch = buildServices.find((service) => service.wide);

const Services = () => (
  <section className="content-section" id="services">
    <div className="container">
      <div className="section-intro">
        <h2>Systems made for the way you work</h2>
        <p>For businesses that have outgrown spreadsheets and ready-made tools.</p>
      </div>

      <ul className="system-grid">
        {systems.map((service) => (
          <li key={service.slug}>
            <Link to={servicePath(service.slug)}>
              <BrickIcon name={service.icon} size={56} />
              <h3>{service.name}</h3>
              <p>{service.card}</p>
              <span className="system-grid__price">
                {formatPrice(service)}
                <ArrowRightIcon size={18} />
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {launch && (
        <Link to={servicePath(launch.slug)} className="launch-band">
          <BrickIcon name={launch.icon} size={56} />
          <span>
            <strong>Starting a new business?</strong>
            <span>{launch.card}</span>
          </span>
          <span className="launch-band__price">
            {formatPrice(launch)}
            <ArrowRightIcon size={18} />
          </span>
        </Link>
      )}

      <div className="service-more">
        <div>
          <h3>We set it up for you</h3>
          <p>The jobs most owners do not want to do themselves. We do them and hand you the keys.</p>
          <ul className="setup-list">
            {setupServices.map((service) => (
              <li key={service.slug}>
                <Link to={servicePath(service.slug)}>
                  <BrickIcon name={service.icon} size={32} />
                  <span>
                    <strong>{service.name}</strong>
                    <span>{service.card}</span>
                    {service.price && <em>{formatPrice(service)}</em>}
                  </span>
                  <ArrowRightIcon size={18} />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3>We also build</h3>
          <p>Every project comes with support after launch, for as long as you need it.</p>
          <dl className="also-list">
            {alsoBuilt.map((item) => (
              <div key={item.title}>
                <dt>{item.title}</dt>
                <dd>{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  </section>
);

export default Services;
