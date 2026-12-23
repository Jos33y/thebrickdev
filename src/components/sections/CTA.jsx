/**
 * CTA - Call to Action section
 * Full-width banner with brick accent
 */

import { ArrowRightIcon, MailIcon } from '../common';
import { contact } from '../../data/portfolio';
import { freeCall, whatsappLink, mailLink } from '../../lib/contactLinks';

const CTA = ({
  title = 'What should your business stop doing by hand?',
  description = 'Tell us in a few lines. We reply with what we would build, what it costs and how long it takes.',
  message = freeCall.message,
  subject,
  action = 'Book a free call',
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

            <p className="cta-call">
              {message === freeCall.message ? (
                `The first call is free: ${freeCall.minutes} minutes, no obligation. You leave knowing if it is worth building and roughly what it costs.`
              ) : (
                <>
                  Prefer to talk first?{' '}
                  <a href={whatsappLink(freeCall.message)}>Book a free {freeCall.minutes}-minute call</a>.
                </>
              )}
            </p>
          </div>

          {/* Bottom Brick Border */}
          <div className="cta-brick-border" aria-hidden="true"></div>
        </div>
      </div>
    </section>
  );
};

export default CTA;