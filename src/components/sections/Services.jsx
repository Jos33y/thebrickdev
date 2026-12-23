/**
 * Services - What We Build section
 * First the three systems with their own page, then everything else we build,
 * then the smaller setup jobs. Service pages come from src/data/services.js.
 */

import { Link } from 'react-router-dom';
import { ArrowRightIcon } from '../common';
import { EcommerceIcon, MvpIcon, PortalIcon, WebAppIcon } from '../common/ServiceIcons';
import { buildServices, setupServices, servicePath } from '../../data/services';

const buildIcons = {
  'custom-booking-system': WebAppIcon,
  'custom-client-portal': PortalIcon,
  'custom-ecommerce-website': EcommerceIcon,
  'small-business-branding-package': MvpIcon,
};

const alsoBuilt = [
  { title: 'Business websites', text: 'Fast pages that explain what you do and bring you enquiries.' },
  { title: 'Mobile and desktop apps', text: 'Android, Windows and Chrome, joined to the same account as your website.' },
  { title: 'Payments and fintech', text: 'Checkout, wallets, payouts and records that agree to the last cent.' },
  { title: 'APIs and integrations', text: 'Your systems connected, so nobody copies between them by hand.' },
  { title: 'First versions of new products', text: 'The smallest version that real customers can use and pay for.' },
  { title: 'Blockchain and Web3', text: 'Smart contracts and wallets, where a project truly needs them.' },
];

const formatPrice = (price) => `$${price.toLocaleString('en-US')}`;

const Services = () => {
  return (
    <section className="section section-alt" id="services">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-label">What We Build</span>
          <h2 className="section-title">Systems made for the way you work</h2>
          <p className="section-description">
            For businesses that have outgrown spreadsheets and ready-made tools.
          </p>
        </div>

        {/* The systems and the launch package, each with its own page */}
        <div className="build-grid">
          {buildServices.map((service) => {
            const Icon = buildIcons[service.slug];
            return (
              <Link key={service.slug} to={servicePath(service.slug)} className={`service-brick ${service.wide ? 'service-brick--wide' : ''}`}>
                <span className="service-brick__icon">
                  <Icon size={28} />
                </span>
                <div className="build-card__body">
                  {service.wide && <p className="build-card__label">Starting a new business?</p>}
                  <h3 className="service-brick__title">{service.name}</h3>
                  <p className="build-card__text">{service.card}</p>
                </div>
                <span className="build-card__foot">
                  <span>
                    {service.fixedPrice ? '' : 'From '}
                    {formatPrice(service.price)}
                  </span>
                  <ArrowRightIcon size={18} />
                </span>
              </Link>
            );
          })}
        </div>

        {/* Everything else */}
        <div className="also-built">
          <h3>We also build</h3>
          <dl>
            {alsoBuilt.map((item) => (
              <div key={item.title}>
                <dt>{item.title}</dt>
                <dd>{item.text}</dd>
              </div>
            ))}
          </dl>
          <p>
            Every project comes with support after launch, and we can look after the system for as long
            as you need.
          </p>
        </div>

        {/* Setup jobs with their own page */}
        <div className="setup-services">
          <h3>Set up and secured for you</h3>
          <p>The jobs most owners do not want to do themselves. We do them and hand you the keys.</p>
          <ul>
            {setupServices.map((service) => (
              <li key={service.slug}>
                <Link to={servicePath(service.slug)}>
                  <strong>{service.name}</strong>
                  <span>{service.card}</span>
                  {service.price && <em>From {formatPrice(service.price)}</em>}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Services;
