/**
 * Footer - links and company details.
 *
 * The name, address, phone and registration number are required by the
 * Flutterwave compliance review. Do not remove them.
 */

import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  BrickIcon,
  BrickMark,
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  TelegramIcon,
  UpworkIcon,
  WhatsAppIcon,
  XIcon,
} from '../common';
import { contact } from '../../data/portfolio';
import { services, servicePath } from '../../data/services';
import { mailLink, whatsappLink } from '../../lib/contactLinks';

const studioLinks = [
  { to: '/#work', label: 'Work' },
  { to: '/#pricing', label: 'Pricing' },
  { to: '/#process', label: 'Process' },
  { to: '/guides', label: 'Guides' },
  { to: '/blog', label: 'Blog' },
  { to: '/about', label: 'About' },
];

const legalLinks = [
  { to: '/terms', label: 'Terms and conditions' },
  { to: '/refund-policy', label: 'Refund policy' },
  { to: '/privacy-policy', label: 'Privacy policy' },
];

const socialLinks = [
  { href: contact.social.linkedin, icon: LinkedinIcon, label: 'LinkedIn' },
  { href: contact.social.github, icon: GithubIcon, label: 'GitHub' },
  { href: contact.social.twitter, icon: XIcon, label: 'X' },
  { href: contact.social.instagram, icon: InstagramIcon, label: 'Instagram' },
  { href: contact.social.telegram, icon: TelegramIcon, label: 'Telegram' },
  { href: contact.social.upwork, icon: UpworkIcon, label: 'Upwork' },
];

// Secret portal access: five clicks on the logo, each within 2 seconds of the
// one before. Kept outside the component, because the first click can open the
// home page, which has its own footer.
let logoClicks = 0;
let logoTimer;

const Footer = () => {
  const navigate = useNavigate();
  const isHome = useLocation().pathname === '/';

  const onLogoClick = (e) => {
    clearTimeout(logoTimer);
    logoTimer = setTimeout(() => (logoClicks = 0), 2000);
    logoClicks += 1;
    if (logoClicks === 1) return;
    // From the second click on: stay here and count
    e.preventDefault();
    if (logoClicks >= 5) {
      logoClicks = 0;
      navigate('/portal');
    }
  };

  // Sections of the home page: glide to them there, open the home page from anywhere else
  const onSectionClick = (e, to) => {
    const section = isHome && to.startsWith('/#') && document.querySelector(to.slice(1));
    if (!section) return;
    e.preventDefault();
    section.scrollIntoView({ behavior: 'smooth' });
  };

  const column = (title, links) => (
    <nav className="footer-column" aria-label={title}>
      <h2 className="footer-title">{title}</h2>
      <ul>
        {links.map(({ to, label }) => (
          <li key={to}>
            <Link to={to} className="footer-link" onClick={(e) => onSectionClick(e, to)}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-brand">
            <Link to="/" className="footer-logo" aria-label="The Brick Dev Studios, home page" onClick={onLogoClick}>
              <BrickMark className="footer-logo-mark" size={40} />
              <span>
                <span className="footer-logo-text">THE BRICK DEV</span>
                <span className="footer-logo-studios">STUDIOS</span>
              </span>
            </Link>
            <p className="footer-tagline">
              We build the systems a business runs on, and websites that bring customers.
            </p>
            <ul className="footer-social">
              {socialLinks.map((social) => (
                <li key={social.label}>
                  <a href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label}>
                    <social.icon size={20} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {column('Studio', studioLinks)}
          {column(
            'Services',
            services.map((service) => ({ to: servicePath(service.slug), label: service.footerLabel }))
          )}

          <div className="footer-contact">
            <h2 className="footer-title">Contact</h2>
            <address>
              <a href={mailLink()} className="footer-link">
                <BrickIcon name="mail" size={20} />
                {contact.email}
              </a>
              <a
                href={whatsappLink('Hello, I would like to talk about a project with The Brick Dev Studios.')}
                className="footer-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon size={20} />
                <span>
                  +234 816 243 8553 <small>WhatsApp</small>
                </span>
              </a>
              <a href="tel:+2347037344408" className="footer-link">
                <BrickIcon name="phone" size={20} />
                <span>
                  +234 703 734 4408 <small>Call or SMS</small>
                </span>
              </a>
              <p>
                <BrickIcon name="found" size={20} />
                <span>
                  6 Funmilayo Awodiya Close
                  <br />
                  Ige Estate, Ajasa/Amikanle
                  <br />
                  Lagos, Nigeria
                </span>
              </p>
            </address>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} The Brick Dev Studios, registered in Nigeria, BN&nbsp;8617842
          </p>
          <ul>
            {legalLinks.map(({ to, label }) => (
              <li key={to}>
                <Link to={to} className="footer-link">
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <a href="/cv" className="footer-link" target="_blank" rel="noopener noreferrer">
                CV
              </a>
            </li>
            {/* Secret portal link: looks like a version number */}
            <li>
              <Link to="/portal" className="footer-link">
                v1.0
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
