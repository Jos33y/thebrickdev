/**
 * CTA - the last section of every public page.
 * A wall with one brick missing: it is laid as the section comes into view.
 */

import { BrickWall, MailIcon, WhatsAppIcon } from '../common';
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
      <div className="container cta">
        <div className="cta__text">
          <h2>{title}</h2>
          <p>{description}</p>

          <div className="cta__actions">
            <a href={whatsappLink(message)} className="btn btn-primary btn-lg">
              <WhatsAppIcon size={20} />
              {action}
            </a>
            <a href={mailLink(subject)} className="btn btn-secondary btn-lg">
              <MailIcon size={20} />
              {contact.email}
            </a>
          </div>

          <p className="cta__call">
            {message === freeCall.message ? (
              `The first call is free: ${freeCall.minutes} minutes, no obligation. You leave knowing if it is worth building and roughly what it costs.`
            ) : (
              <>
                Would you rather speak than type?{' '}
                <a href={whatsappLink(freeCall.message)}>Book a free {freeCall.minutes}-minute call</a>.
              </>
            )}
          </p>
        </div>

        <BrickWall />
      </div>
    </section>
  );
};

export default CTA;
