/**
 * Service pages - content for /services/<slug>
 *
 * To add a service page: add one entry here. The route, the sitemap entry,
 * the structured data, the home page card and the footer link all come from it.
 *
 * To hide a page: add hidden: true to its entry. It then has no route, no card,
 * no footer link and no sitemap entry. Remove the line to bring it back.
 *
 * Rules for this copy: known facts only, no prices until they are confirmed,
 * no promises about rankings, plain words.
 */

const allServices = [
  {
    slug: 'domain-and-business-email',
    name: 'Domain and business email setup',
    footerLabel: 'Domain and email setup',
    card: 'A domain in your own name and email at your own address, working on your phone and computer.',
    metaTitle: 'Domain and Business Email Setup | The Brick Dev Studios',
    metaDescription:
      'We register your domain in your name, set up email at your own address and get it working on your phone and computer. You do not touch a DNS setting.',
    title: 'Domain and business email, set up for you',
    intro:
      'You get a domain in your own name, email at your own address, such as hello@yourbusiness.com, and both working on your phone and computer. You do not have to touch a single DNS setting.',
    panel: {
      title: 'What you own at the end',
      rows: [
        { label: 'Domain', value: 'Registered to you, on your own account' },
        { label: 'Email', value: 'you@yourbusiness.com, plus shared addresses such as info@' },
        { label: 'Logins', value: 'Yours. We hand over every one' },
        { label: 'Renewals', value: 'Dates and costs written down in one place' },
      ],
    },
    includesTitle: 'What we set up',
    includes: [
      {
        title: 'The domain',
        text: 'We help you choose a name that is free and easy to spell, and register it on an account that belongs to you. If you already have a domain, we work with that one.',
      },
      {
        title: 'The mailboxes',
        text: 'Google Workspace, Microsoft 365 or Zoho Mail. We explain the difference in plain words and set up the one that fits your team and budget.',
      },
      {
        title: 'The records behind it',
        text: 'MX, SPF, DKIM and DMARC, so your email arrives and other mail servers can check that it is really from you.',
      },
      {
        title: 'Your phone and computer',
        text: 'We connect the mailbox to the apps you already use and send test emails both ways before we call it finished.',
      },
      {
        title: 'Your old email',
        text: 'If you are moving from another provider and it allows the export, we copy your old messages across before the switch.',
      },
      {
        title: 'A handover sheet',
        text: 'One page with what you have, where it lives, when it renews and who to call. If you ever stop working with us, nothing is locked.',
      },
    ],
    steps: [
      { title: 'You tell us the name', text: 'The business name, who needs an address, and any domain or email you already have.' },
      { title: 'You get a fixed price', text: 'In writing, before any work starts, with the yearly and monthly costs from the providers listed separately.' },
      { title: 'We set it up', text: 'You approve the purchase on your own account. We do the technical part.' },
      { title: 'We test and hand over', text: 'Email goes in and out, on your phone and computer, and the logins are yours.' },
    ],
    proof: {
      text: 'For Toolvine, a mentoring nonprofit, we set up the domain records for both the team mailboxes and the emails the platform sends, with SPF and DKIM verified on each.',
      project: 'toolvine',
      linkText: 'See the Toolvine project',
    },
    faqs: [
      {
        q: 'Who owns the domain?',
        a: 'You do. It is registered in your name or your business name, on your own account. We ask for access to set it up, and you can remove that access at any time.',
      },
      {
        q: 'Are the domain and mailbox fees included in your price?',
        a: 'No. The domain registrar and the email provider charge you directly, so the accounts stay yours. We tell you those costs before you buy anything.',
      },
      {
        q: 'I bought a domain years ago and cannot get into it. Can you help?',
        a: 'Often, yes. We find out where it is registered and guide you through the recovery with that company. They decide what proof they need, so we cannot promise the result.',
      },
      {
        q: 'How long does it take?',
        a: 'The setup is short. The waiting is usually for DNS changes to spread, which can take up to 48 hours, or for a provider to confirm your account.',
      },
    ],
    related: ['email-security', 'google-business-profile'],
    message: 'Hello, I need a domain and business email set up.',
    cta: { title: 'Tell us the name you have in mind', text: 'Send the business name and how many people need an address. We reply with a fixed price.' },
  },
  {
    slug: 'google-business-profile',
    name: 'Google Business Profile setup',
    footerLabel: 'Google Business Profile',
    card: 'Your business on Google Search and Maps, with the right address, hours and photos.',
    metaTitle: 'Google Business Profile Setup | The Brick Dev Studios',
    metaDescription:
      'We set up your business on Google Search and Maps, prepare the details and photos, and guide you through verification. Based in Lagos, working with clients anywhere.',
    title: 'Get your business on Google Search and Maps',
    intro:
      'When someone searches your business name, they should find your address, opening hours, phone number and photos. We set up the Google Business Profile, prepare everything it needs and take you through verification.',
    panel: {
      title: 'What people will see',
      rows: [
        { label: 'Name', value: 'Exactly as on your sign and your website' },
        { label: 'Category', value: 'The one that matches what customers search for' },
        { label: 'Hours', value: 'Including public holidays' },
        { label: 'Actions', value: 'Call, directions, website' },
      ],
    },
    includesTitle: 'What we do',
    includes: [
      {
        title: 'Create or claim the profile',
        text: 'If Google already has a listing for you, or an old one made by somebody else, we go through the claim process instead of making a duplicate.',
      },
      {
        title: 'Get the details right',
        text: 'Name, category, address or service area, hours, phone, website and services, written the way Google asks for them.',
      },
      {
        title: 'Prepare the photos',
        text: 'Your shopfront, your work and your team, sized for Google. You send phone photos and we choose and prepare them.',
      },
      {
        title: 'Prepare you for verification',
        text: 'Google often asks for a video, recorded on a phone at the business. We give you a shot list first, so you record it once and well.',
      },
      {
        title: 'Match your website',
        text: 'The same name, address and phone number on your site and in its structured data, so Google sees one business and not two.',
      },
      {
        title: 'Show you how to run it',
        text: 'How to answer reviews, add photos and change your hours, plus a direct link you can send to customers who want to leave a review.',
      },
    ],
    steps: [
      { title: 'We check that you qualify', text: 'Google only accepts businesses that meet customers in person, at your place or at theirs. An online-only shop does not qualify, and we say so before you pay.' },
      { title: 'You send the details', text: 'We give you a short list: hours, services, photos and proof of the address.' },
      { title: 'We build it, you verify', text: 'The profile stays on your own Google account. Google chooses the verification method and makes the decision.' },
      { title: 'We hand it over', text: 'You get a short guide and full control of the profile.' },
    ],
    proof: {
      text: 'We set up the Google Business Profile for BlackTribe Fashion in Lekki, Lagos. It was verified in November 2026, with the address matched across Google, the website and its structured data.',
      project: 'blacktribe-fashion',
      linkText: 'See the BlackTribe project',
    },
    faqs: [
      {
        q: 'Can you guarantee the first position on Google Maps?',
        a: 'No, and nobody honestly can. A complete, verified and accurate profile gives you a fair chance. Distance, reviews and competition also decide the order.',
      },
      {
        q: 'I work from home. Do I have to show my address?',
        a: 'No. If you visit customers and they do not come to you, Google asks you to leave the address off and list the areas you serve.',
      },
      {
        q: 'Can you add reviews for me?',
        a: 'No. We do not write or buy reviews. We give you a link and simple wording to ask your real customers.',
      },
      {
        q: 'My profile was suspended. Can you help?',
        a: 'We can look for the likely cause, correct the details and help you prepare the appeal with your documents. Google makes the final decision.',
      },
    ],
    related: ['domain-and-business-email', 'email-security'],
    message: 'Hello, I would like my business set up on Google.',
    cta: { title: 'Is your business on Google yet?', text: 'Send us the business name and the city. We will look at what Google shows today and tell you what is missing.' },
  },
  {
    slug: 'email-security',
    name: 'Email security: SPF, DKIM and DMARC',
    footerLabel: 'Email security',
    card: 'SPF, DKIM and DMARC set up properly, so strangers cannot send email in your name.',
    metaTitle: 'SPF, DKIM and DMARC Setup | The Brick Dev Studios',
    metaDescription:
      'We set up SPF, DKIM and DMARC so nobody can send email that looks like it came from you, then move the policy from monitoring to blocking without losing real mail.',
    title: 'Stop strangers from sending email in your name',
    intro:
      'Without three small records on your domain, anyone can send an email that looks like it came from you: a false invoice, a donation request, a message from the director. We set the records up, watch the reports and turn on the blocking.',
    panel: {
      title: 'What a protected domain publishes',
      mono: true,
      rows: [
        { label: 'SPF', value: 'v=spf1 include:your-mail-provider ~all' },
        { label: 'DKIM', value: 'v=DKIM1; k=rsa; p=your-public-key' },
        { label: 'DMARC', value: 'v=DMARC1; p=reject; rua=mailto:reports@yourdomain' },
      ],
    },
    includesTitle: 'What the three records do, and what we do with them',
    includes: [
      {
        title: 'SPF: who may send',
        text: 'A list of the services allowed to send email for your domain. We find every one you use, including the newsletter tool and the website forms, and remove the ones you left years ago.',
      },
      {
        title: 'DKIM: the signature',
        text: 'Each email is signed, so the receiver can tell that it was not changed on the way. We turn it on for every service that sends for you.',
      },
      {
        title: 'DMARC: the instruction',
        text: 'It tells other mail servers what to do with email that fails the checks: nothing, spam folder or refuse. It also sends you reports.',
      },
      {
        title: 'Reading the reports',
        text: 'The reports arrive as raw data files. We read them, separate your real senders from the false ones and fix what is still failing.',
      },
      {
        title: 'Moving to blocking',
        text: 'We go from p=none to quarantine and then to reject, one step at a time, once the reports show your real email passes.',
      },
      {
        title: 'A record of every change',
        text: 'What was there before, what is there now and why, in language your board or your next IT person can follow.',
      },
    ],
    note: {
      title: 'Many domains stop at p=none, and that protects nobody',
      paragraphs: [
        'A DMARC record with p=none only watches. False emails still arrive. It is the right place to start and the wrong place to stay, and many organisations have been there for years without knowing.',
      ],
      bullets: [
        {
          text: 'Gmail: every sender needs SPF or DKIM, and anyone sending more than 5,000 messages a day needs SPF, DKIM and DMARC.',
          link: { href: 'https://support.google.com/a/answer/81126', label: 'Google sender guidelines' },
        },
        {
          text: 'Netherlands: the Internet.nl email test asks for a DMARC policy of quarantine or reject. A policy of none does not pass.',
          link: { href: 'https://internet.nl/article/email-test-on-internetnl-extended', label: 'Internet.nl' },
        },
        {
          text: 'Germany: the BSI covers SPF, DKIM and DMARC in its technical guideline on email authentication, TR-03182.',
          link: { href: 'https://bsi.bund.de/dok/TR-03182-en', label: 'BSI TR-03182' },
        },
      ],
    },
    steps: [
      { title: 'You send your domain name', text: 'We read the public DNS records only. We do not scan your website or your mailboxes.' },
      { title: 'You see what is missing', text: 'In plain words, with a fixed price to put it right.' },
      { title: 'We publish the records', text: 'With access you give us, or by sending exact instructions to whoever manages your DNS.' },
      { title: 'We watch, then tighten', text: 'Reports first, blocking after, so your real email is not caught by the new rules.' },
    ],
    proof: {
      text: 'We build email software as well as setting it up. Trovarcis, our own product, checks SPF, DKIM, DMARC and blocklists for any domain.',
      project: 'trovarcis',
      linkText: 'See the Trovarcis project',
    },
    faqs: [
      {
        q: 'Will this change how my team uses email?',
        a: 'No. Nobody has to learn anything or change an app. The work happens in your domain settings.',
      },
      {
        q: 'Could it stop my real emails?',
        a: 'It can if somebody switches on blocking too early. That is why we read the reports first and only tighten the policy when your real senders pass.',
      },
      {
        q: 'Will this get us out of the spam folder?',
        a: 'It removes one common reason for landing there. Content, sending habits and your domain history matter too, so we do not promise a result.',
      },
      {
        q: 'We are a church or a small nonprofit. Is this for us?',
        a: 'Yes. False payment and donation requests work because people trust the sender. The setup is the same for five mailboxes as for fifty.',
      },
    ],
    related: ['website-exposure-check', 'domain-and-business-email', 'google-business-profile'],
    message: 'Hello, please look at the email security of my domain: ',
    cta: { title: 'Send us your domain name', text: 'We read the public records and tell you which of the three are missing or not doing their job.' },
  },
  {
    slug: 'website-exposure-check',
    // Hidden until the permission form is written and the check has been practised.
    hidden: true,
    name: 'Website exposure check',
    footerLabel: 'Website exposure check',
    card: 'We look for files and pages your website should not be showing. Only with your written permission.',
    metaTitle: 'Website Exposure Check | The Brick Dev Studios',
    metaDescription:
      'We look for backups, configuration files and forgotten pages your website is showing the public, then help you close them. Only with written permission from the owner.',
    title: 'Find out what your website is showing the public',
    intro:
      'Old backups, configuration files, test pages and logs are often left on a website, open to anyone who guesses the address. We look for them, tell you what we found and help you close them.',
    panel: {
      title: 'What the written permission names',
      rows: [
        { label: 'Who', value: 'The owner of the website, or someone authorised to sign for it' },
        { label: 'Where', value: 'The exact web addresses we may check, and no others' },
        { label: 'When', value: 'The dates and hours' },
        { label: 'What', value: 'What we may do, and what we will not do' },
        { label: 'Stop', value: 'A contact on each side who can stop the check at once' },
      ],
    },
    permission: {
      title: 'No signature, no check',
      text: 'We do not test any website until its owner has signed a written permission. That protects you, us and your hosting company. If your site is on shared hosting or managed by an agency, we help you find out whether they need to agree as well.',
    },
    includesTitle: 'What we look for',
    includes: [
      {
        title: 'Files that hold secrets',
        text: 'Configuration and environment files, where passwords and API keys are often kept.',
      },
      {
        title: 'Backups and old copies',
        text: 'Zip files, database exports and the old version of the site that nobody deleted.',
      },
      {
        title: 'Open folders',
        text: 'Folders that list everything inside them, including uploads that customers believed were private.',
      },
      {
        title: 'Forgotten pages',
        text: 'Test pages, unused admin logins and installers left behind after a launch.',
      },
      {
        title: 'Logs and error pages',
        text: 'Pages that tell a stranger which software you run and where it is weak.',
      },
      {
        title: 'The way round your protection',
        text: 'Whether the same files can be reached directly on the server when the main address blocks them.',
      },
    ],
    note: {
      title: 'What this is not',
      paragraphs: [
        'This is a check of what is already visible, not a full penetration test. We do not guess passwords, break into accounts, overload the site or change anything on it.',
        'If we come across personal data, we stop there, do not copy it and tell you the same day.',
      ],
    },
    steps: [
      { title: 'We agree the scope', text: 'Which addresses, which days and who to call. You get a fixed price in writing.' },
      { title: 'You sign the permission', text: 'We send the form. The check starts only after it comes back signed.' },
      { title: 'We check, slowly', text: 'At an agreed time and at a gentle pace, so your visitors do not notice.' },
      { title: 'You get the report', text: 'What is open, why it matters, how to close it and what to do first. Then we check again after the fixes.' },
    ],
    proof: {
      text: 'We run our own servers and our own products, and we have found and closed this kind of exposure on a live system. The usual cause is one file left in the wrong place.',
    },
    faqs: [
      {
        q: 'Can you check a competitor or a supplier for me?',
        a: 'No. Only the owner of a website can give permission to test it.',
      },
      {
        q: 'Will my website go down?',
        a: 'The check only asks for pages, the way a browser does, and we keep the pace low. We agree a time with you, and one message stops it.',
      },
      {
        q: 'Do you fix what you find?',
        a: 'Yes, if you want us to, for a separate price. Or we give clear instructions to your developer or hosting company.',
      },
      {
        q: 'Does a clean report mean my site is secure?',
        a: 'It means we did not find open files on the addresses you listed on that day. It does not test everything, and the report says so.',
      },
    ],
    related: ['email-security', 'domain-and-business-email'],
    message: 'Hello, I own a website and would like an exposure check. The address is: ',
    cta: { title: 'Ask for the permission form', text: 'Tell us which website you own. We send the form and a fixed price, and nothing is tested before you sign.' },
  },
];

export const services = allServices.filter((service) => !service.hidden);

export const serviceBySlug = Object.fromEntries(services.map((service) => [service.slug, service]));

export const servicePath = (slug) => `/services/${slug}`;

export default services;
