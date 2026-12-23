/**
 * Guides and blog posts.
 *
 * Guides (/guides) are how-to pages: a problem and the steps that fix it.
 * Blog posts (/blog) are general talk: advice, opinions and costs.
 * An entry is a guide unless it says section: 'blog'.
 *
 * To add one:
 *   1. Add one entry here, with the date it should go out.
 *   2. Write the text in src/content/guides/<slug>.md
 *
 * Release: it goes live by itself at 08:00 Lagos time on its date (or at
 * "time", if set). No new deploy is needed on the day, only one deploy before
 * it (see server.js). Until then it has no page, no link and no sitemap entry
 * on the live site. "npm run dev" shows everything, with scheduled ones marked.
 *
 * updated - set this only when the text really changes.
 * service / project - the page a reader should see next.
 *
 * Readers are business owners in any country: prices in US dollars, no
 * developer topics, sources linked, no client names or figures that are not
 * already public.
 *
 * Links: every text should link to the ones near it, also to ones that come
 * out later. A link stays plain words until its page is out, then it turns
 * into a link by itself (see liveLinks in src/lib/guideBodies.js).
 */

export const guides = [
  // ── Guides: the first set, then one a day ──
  {
    slug: 'quickbooks-invoices-going-to-spam',
    date: '2026-12-23',
    time: '00:00',
    topic: 'Business email',
    title: 'QuickBooks invoices going to spam? Why it happens and how to fix it',
    metaTitle: 'QuickBooks Invoices Going to Spam? How to Fix It for Good',
    description:
      'QuickBooks sends invoices from an Intuit address, not yours. The fix for Google, Microsoft 365 and QuickBooks Desktop, and what to tell customers today.',
    service: 'email-security',
  },
  {
    slug: 'take-ownership-of-a-website',
    date: '2026-12-23',
    time: '00:00',
    topic: 'Domains and hosting',
    title: 'How to take ownership of a website when someone else controls it',
    metaTitle: 'How to Take Ownership of a Website Someone Else Controls',
    description:
      'Your old developer, agency or volunteer still holds your website? How to get the domain, hosting, files and logins into your name, in the safest order.',
    service: 'domain-and-business-email',
  },
  {
    slug: 'why-business-emails-go-to-spam',
    date: '2026-12-23',
    time: '00:00',
    topic: 'Business email',
    title: 'Why your business emails go to spam, and how to fix it',
    metaTitle: 'Why Your Business Emails Go to Spam and How to Fix It',
    description:
      'Check SPF, DKIM and DMARC in two minutes with a message to yourself, then fix the usual causes of business email landing in spam.',
    service: 'email-security',
  },
  {
    slug: 'xero-invoices-going-to-spam',
    date: '2026-12-23',
    time: '00:00',
    topic: 'Business email',
    title: 'Xero invoices going to spam or junk? Four fixes that work today',
    metaTitle: 'Xero Invoices Going to Spam or Junk? Four Fixes That Work',
    description:
      'Xero sends your invoices from its own address, and you cannot change that yet. Four ways to get them seen, and the settings that will not help.',
    service: 'email-security',
  },
  {
    slug: 'wordpress-contact-form-emails-going-to-spam',
    date: '2026-12-23',
    time: '00:00',
    topic: 'Business email',
    title: 'WordPress contact form emails going to spam? Three fixes, in order',
    metaTitle: 'WordPress Contact Form Emails Going to Spam? 3 Fixes',
    description:
      'Your contact form may be losing enquiries. How to test it, the From address mistake most forms make, and how to send through a real mail service.',
    service: 'email-security',
  },
  {
    slug: 'put-your-business-on-google-maps',
    date: '2026-12-23',
    time: '00:00',
    topic: 'Being found on Google',
    title: 'How to put your business on Google Maps and get verified',
    metaTitle: 'How to Put Your Business on Google Maps and Get Verified',
    description:
      'Add your business to Google Maps for free, with or without a shop: the name rule that gets profiles suspended, and how to pass the video verification.',
    service: 'google-business-profile',
  },
  {
    slug: 'someone-is-sending-emails-as-my-business',
    date: '2026-12-23',
    time: '00:00',
    topic: 'Business email',
    title: 'Someone is sending emails pretending to be your business: what to do',
    metaTitle: 'Someone Is Sending Emails From My Business Address: What to Do',
    description:
      'Fake invoices or strange emails in your business name? Find out if you were hacked or copied, what to tell customers today, and how to stop it.',
    service: 'email-security',
  },
  {
    slug: 'website-not-showing-on-google',
    date: '2026-12-23',
    time: '00:00',
    topic: 'Being found on Google',
    title: 'Why your website is not showing on Google, and what to do about it',
    metaTitle: 'Why Is My Website Not Showing on Google? How to Fix It',
    description:
      'Find out in one minute whether Google knows your website exists, then fix the real reason: too new, blocked by a setting, or nothing for people to find.',
    service: 'google-business-profile',
  },
  {
    slug: 'excel-to-web-app',
    date: '2026-12-23',
    time: '00:00',
    topic: 'Running the business',
    title: 'Excel to web app: converter, no-code tool or custom build?',
    metaTitle: 'Excel to Web App: Converter, No-Code Tool or Custom Build?',
    description:
      'Three ways to turn an Excel spreadsheet into a web app, which one fits a calculator, a shared list or a process, and what to clean up before you start.',
    service: 'custom-client-portal',
    project: 'brickdev-portal',
  },
  {
    slug: 'domain-expired-how-to-get-it-back',
    date: '2026-12-23',
    time: '00:00',
    topic: 'Domains and hosting',
    title: 'Your domain expired: how to get it back, and how long you have',
    metaTitle: 'Domain Expired? How to Get Your Domain Back in Time',
    description:
      'What happens after a domain expires, how many days you have at each stage, what to do if you cannot log in, and how to stop it happening again.',
    service: 'domain-and-business-email',
  },
  {
    slug: 'website-handover-checklist',
    date: '2026-12-23',
    time: '00:00',
    topic: 'Domains and hosting',
    title: 'Website handover checklist: what to get from your developer before the final payment',
    metaTitle: 'Website Handover Checklist for Business Owners',
    description:
      'Everything to collect from your web developer before the last payment: domain, hosting, code, logins, licences and five tests to run on the day.',
    service: 'domain-and-business-email',
  },
  {
    slug: 'google-business-profile-video-verification-failed',
    date: '2026-12-23',
    time: '00:00',
    topic: 'Being found on Google',
    title: 'Google Business Profile video verification failed? Fix the reason, then film once',
    metaTitle: 'Google Business Profile Video Verification Failed? Fix It',
    description:
      'Why Google rejects verification videos, what the video has to prove, how to film it with or without a shop, and what to do when no options are left.',
    service: 'google-business-profile',
  },
  {
    slug: 'dmarc-policy-not-enabled',
    date: '2026-12-23',
    time: '00:00',
    topic: 'Business email',
    title: 'DMARC quarantine/reject policy not enabled: what it means and how to fix it safely',
    metaTitle: 'DMARC Quarantine/Reject Policy Not Enabled: Safe Fix',
    description:
      'What the DMARC policy warning means in plain words, whether you need to act today, and five steps that will not block your own invoices.',
    service: 'email-security',
  },
  {
    slug: 'how-to-stop-double-bookings',
    date: '2026-12-23',
    time: '00:00',
    topic: 'Running the business',
    title: 'How to stop double bookings: five rules and a two-phone test',
    metaTitle: 'How to Stop Double Bookings in Your Business: 5 Rules',
    description:
      'Why double bookings happen, five rules that prevent them without new software, and how to test a booking tool before you trust it.',
    service: 'custom-booking-system',
    project: 'locappoint',
  },
  {
    slug: 'shopify-emails-going-to-spam',
    date: '2026-12-24',
    topic: 'Business email',
    title: 'Shopify emails going to spam? Fix your order confirmations in three steps',
    metaTitle: 'Shopify Emails Going to Spam? Fix It in 3 Steps',
    description:
      'Why Shopify order confirmations land in spam or come from shopifyemail.com, and how to authenticate your domain without breaking your other email.',
    service: 'email-security',
  },
  {
    slug: 'wix-form-not-sending-email',
    date: '2026-12-25',
    topic: 'Website forms',
    title: 'Wix form not sending email? Find your missing messages, then fix it',
    metaTitle: 'Wix Form Not Sending Email? 6 Checks That Fix It',
    description:
      'Your Wix form messages are probably not lost. Where to find them, which sender addresses to allow, and the automation setting most people miss.',
    service: 'email-security',
  },
  {
    slug: 'google-business-profile-suspended',
    date: '2026-12-26',
    topic: 'Being found on Google',
    title: 'Google Business Profile suspended? What to fix before you appeal',
    metaTitle: 'Google Business Profile Suspended? Fix It Before You Appeal',
    description:
      'You get one appeal, so prepare it. The usual reasons for a suspension, what to correct first, the evidence Google accepts, and what to write.',
    service: 'google-business-profile',
  },
  {
    slug: 'transfer-domain-from-wix',
    date: '2026-12-27',
    topic: 'Domains and hosting',
    title: 'How to transfer your domain from Wix without losing your email',
    metaTitle: 'How to Transfer a Domain From Wix Without Losing Email',
    description:
      'Move a domain away from Wix step by step: the 60-day rule, the code, and the DNS records you must save first so that your email keeps working.',
    service: 'domain-and-business-email',
  },
  {
    slug: 'squarespace-form-submissions-not-received',
    date: '2026-12-28',
    topic: 'Website forms',
    title: 'Squarespace form submissions going to spam or not arriving? Where to look',
    metaTitle: 'Squarespace Form Submissions Going to Spam or Missing?',
    description:
      'Three places a missing Squarespace form message can be, the exact sender address to allow, and how to keep a second copy of every enquiry.',
    service: 'email-security',
  },
  {
    slug: 'multiple-spf-records',
    date: '2026-12-29',
    topic: 'Business email',
    title: 'Multiple SPF records on one domain: how to join them safely',
    metaTitle: 'Multiple SPF Records? How to Merge Them Into One',
    description:
      'A domain may have only one SPF record. See whether you have two, join them into one line in the right order, and stay under the ten lookup limit.',
    service: 'email-security',
  },
  {
    slug: 'business-email-with-your-own-domain',
    date: '2026-12-30',
    topic: 'Business email',
    title: 'How to set up business email with your own domain',
    metaTitle: 'Business Email With Your Own Domain: Setup and Cost',
    description:
      'What business email costs, how to choose between Google, Microsoft and Zoho, whether you can get it free, and the four records you must add.',
    service: 'domain-and-business-email',
  },

  // ── Blog: the first set, then one a day ──
  {
    slug: 'small-business-website-cost',
    section: 'blog',
    date: '2026-12-23',
    time: '00:00',
    topic: 'Planning a project',
    title: 'How much should a small business website cost? Why quotes run from $500 to $15,000',
    metaTitle: 'How Much Should a Small Business Website Cost? A Developer Explains',
    description:
      'Why one developer quotes $500 and another $15,000, what our own prices are, how to hire abroad safely, and seven questions to ask before you pay.',
    project: 'locappoint',
  },
  {
    slug: 'business-outgrown-spreadsheets',
    section: 'blog',
    date: '2026-12-23',
    time: '00:00',
    topic: 'Running the business',
    title: 'Has your business outgrown spreadsheets? Seven signs, and what to do next',
    metaTitle: 'Has Your Business Outgrown Spreadsheets? Seven Signs',
    description:
      'Seven signs that spreadsheets are costing you money, when a ready-made app is enough, and when a system built for you makes sense.',
    service: 'custom-client-portal',
    project: 'brickdev-portal',
  },
  {
    slug: 'booking-app-cost',
    section: 'blog',
    date: '2026-12-23',
    time: '00:00',
    topic: 'Planning a project',
    title: 'How much does a booking app cost? From a $20 tool to a system of your own',
    metaTitle: 'Booking App Development Cost: From a $20 Tool to Custom',
    description:
      'What a booking app or appointment system costs, when a ready-made tool is enough, what pushes the price up, and what to ask before you hire a developer.',
    service: 'custom-booking-system',
    project: 'locappoint',
  },
  {
    slug: 'do-you-need-a-website-if-you-have-social-media',
    section: 'blog',
    date: '2026-12-23',
    time: '00:00',
    topic: 'Getting started',
    title: 'Do you need a website if you already have Instagram and Facebook?',
    metaTitle: 'Do You Need a Website if You Have Social Media?',
    description:
      'A web developer on when social media is enough, what it does badly, the cheap step in between, and the signs that you are ready for a website.',
    service: 'domain-and-business-email',
  },
  {
    slug: 'how-to-choose-a-web-developer',
    section: 'blog',
    date: '2026-12-23',
    time: '00:00',
    topic: 'Getting started',
    title: 'How to choose a web developer: the questions we hope you will not ask',
    metaTitle: 'How to Choose a Web Developer: Questions to Ask First',
    description:
      'A developer explains how to check past work, what to get in writing, how to pay in stages, and the signs that you should walk away.',
    project: 'brickdev-portal',
  },
  {
    slug: 'how-long-does-it-take-to-build-a-website',
    section: 'blog',
    date: '2026-12-24',
    topic: 'Planning a project',
    title: 'How long does it take to build a website? The honest answer',
    metaTitle: 'How Long Does It Take to Build a Small Business Website?',
    description:
      'Two to three weeks for a small business site, longer for a store. Why websites are late, and what to prepare so that yours is not.',
    project: 'opsyn-tech',
  },
  {
    slug: 'wordpress-vs-custom-website',
    section: 'blog',
    date: '2026-12-25',
    topic: 'Choosing what to use',
    title: 'WordPress or a custom website? A custom developer answers',
    metaTitle: 'WordPress vs Custom Website: Which Is Better for You?',
    description:
      'When WordPress is the right choice, when plugins become a problem, what each one costs over time, and how to decide in five minutes.',
    project: 'brickdev-portal',
  },
  {
    slug: 'website-maintenance-cost',
    section: 'blog',
    date: '2026-12-26',
    topic: 'What things cost',
    title: 'Website maintenance cost per month: what you are paying for',
    metaTitle: 'Website Maintenance Cost per Month: What Is Fair?',
    description:
      'What a small business should pay each month for website maintenance, what the plan must include, and the warning signs in a quote.',
    service: 'domain-and-business-email',
  },
  {
    slug: 'custom-software-vs-off-the-shelf',
    section: 'blog',
    date: '2026-12-27',
    topic: 'Choosing what to use',
    title: 'Custom software vs off the shelf: buy it if you can',
    metaTitle: 'Custom Software vs Off the Shelf: How to Decide',
    description:
      'A developer on when to buy software and when to build it: the signs, the real three-year cost, the risks of each, and the middle way.',
    service: 'custom-client-portal',
    project: 'toolvine',
  },
  {
    slug: 'shopify-vs-custom-website',
    section: 'blog',
    date: '2026-12-28',
    topic: 'Choosing what to use',
    title: 'Shopify or a custom website? Do this sum first',
    metaTitle: 'Shopify vs Custom Website: Costs and How to Choose',
    description:
      'What Shopify really costs with apps and payment fees, what a custom store costs, who should stay, and what to protect if you move.',
    service: 'custom-ecommerce-website',
    project: 'hairbytimablaq',
  },
  {
    slug: 'when-to-redesign-a-website',
    section: 'blog',
    date: '2026-12-29',
    topic: 'Planning a project',
    title: 'When should you redesign your website? Good reasons and bad ones',
    metaTitle: 'When to Redesign a Website: Good and Bad Reasons',
    description:
      'Redesign when the site stops doing its job, not when it stops looking new. What to repair first, and how to keep the visitors you have.',
    project: 'blacktribe-fashion',
  },
  {
    slug: 'customer-portal-cost',
    section: 'blog',
    date: '2026-12-30',
    topic: 'What things cost',
    title: 'How much does a customer portal cost, and do you need one?',
    metaTitle: 'Customer Portal Cost: Do You Really Need One?',
    description:
      'Count the questions customers ask first. Three ways to get a customer portal, what moves the price, and what to put in the first version.',
    service: 'custom-client-portal',
    project: 'toolvine',
  },
];

/** Icon of each topic (see src/components/common/BrickIcon.jsx). */
export const topicIcons = {
  'Business email': 'mail',
  'Domains and hosting': 'domain',
  'Being found on Google': 'found',
  'Website forms': 'form',
  'Running the business': 'running',
  'Planning a project': 'plan',
  'Getting started': 'start',
  'Choosing what to use': 'choose',
  'What things cost': 'cost',
};

export const sections = {
  guides: {
    path: '/guides',
    name: 'Guides',
    heading: 'Guides',
    intro:
      'Step by step fixes for business owners: invoices and emails that go to spam, websites and domains you have lost control of, and being found on Google.',
    metaTitle: 'Guides for Business Owners: Email, Websites and Google | The Brick Dev Studios',
    metaDescription:
      'Step by step guides for business owners: fix emails and invoices that go to spam, take control of your website and domain, and get found on Google.',
  },
  blog: {
    path: '/blog',
    name: 'Blog',
    heading: 'Blog',
    intro:
      'Straight talk about websites and software for people who run a business: what things cost, what you can do without, and how to choose who builds it.',
    metaTitle: 'Blog: Websites, Costs and Choosing a Developer | The Brick Dev Studios',
    metaDescription:
      'Straight talk for business owners about what websites and booking systems cost, when you do not need one, and how to choose a developer.',
  },
};

export const sectionOf = (guide) => sections[guide.section ?? 'guides'];

/** 08:00 in Lagos (UTC+1, no clock changes), unless the entry has its own time. */
export const publishedAt = (guide) => `${guide.date}T${guide.time ?? '08:00'}:00+01:00`;

export const releaseTime = (guide) => Date.parse(publishedAt(guide));

export const isReleased = (guide, now = Date.now()) => releaseTime(guide) <= now;

/** Newest first. Leave section out to get both. */
export const releasedGuides = (now = Date.now(), section) =>
  guides
    .filter((guide) => isReleased(guide, now) && (!section || sectionOf(guide) === section))
    .sort((a, b) => b.date.localeCompare(a.date));

/** What to read after this one: closest topic first, then the newest. */
export function relatedGuides(guide, now = Date.now(), count = 4) {
  const score = (other) =>
    (other.topic === guide.topic ? 4 : 0) +
    (guide.service && other.service === guide.service ? 2 : 0) +
    (guide.project && other.project === guide.project ? 2 : 0) +
    (sectionOf(other) === sectionOf(guide) ? 1 : 0);
  return releasedGuides(now)
    .filter((other) => other.slug !== guide.slug)
    .map((other) => [score(other), other])
    .sort(([a], [b]) => b - a)
    .slice(0, count)
    .map(([, other]) => other);
}

export const guidePath = (guide) => `${sectionOf(guide).path}/${guide.slug}`;

export const formatGuideDate = (date) =>
  new Date(`${date}T12:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
