/**
 * CTA - Call to Action section
 * Full-width banner with brick accent
 */

import { ArrowRightIcon, MailIcon } from '../common';
import { contact } from '../../data/portfolio';
import { whatsappLink, mailLink } from '../../lib/contactLinks';

const CTA = ({
  title = 'Ready to build something that works?',
  description = "Tell us about your business and we'll show you what's possible.",
  message = "Hi, I'm interested in discussing a project with The Brick Dev.",
  subject,
  action = 'Start a Project',
}) => {
  return (
    <section className="cta-section" id="contact">
      <div className="container">
        <div className="cta-banner">
          {/* Brick Accent */}
          <div className="cta-brick-accent" aria-hidden="true">
            <span className="cta-brick cta-brick--1"></span>
            <span className="cta-brick cta-brick--2"></span>
            <span className="cta-brick cta-brick--3"></span>
          </div>

          {/* Content */}
          <div className="cta-content">
            <h2 className="cta-title">{title}</h2>
            <p className="cta-description">
              {description}
            </p>

            {/* Actions */}
            <div className="cta-actions">
              <a href={whatsappLink(message)} className="btn btn-primary btn-lg">
                {action}
                <ArrowRightIcon size={18} />
              </a>
              
              <span className="cta-divider">or</span>
              
              <a href={mailLink(subject)} className="cta-email-link">
                <MailIcon size={18} />
                {contact.email}
              </a>
            </div>
          </div>

          {/* Bottom Brick Border */}
          <div className="cta-brick-border" aria-hidden="true"></div>
        </div>
      </div>
    </section>
  );
};

export default CTA;