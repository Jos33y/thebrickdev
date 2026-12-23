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
 * already public. The build stops if a text links to one that comes out later.
 */

export const guides = [
  // ── Guides, one a day ──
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
    date: '2026-12-24',
    topic: 'Domains and hosting',
    title: 'How to take ownership of a website when someone else controls it',
    metaTitle: 'How to Take Ownership of a Website Someone Else Controls',
    description:
      'Your old developer, agency or volunteer still holds your website? How to get the domain, hosting, files and logins into your name, in the safest order.',
    service: 'domain-and-business-email',
  },
  {
    slug: 'why-business-emails-go-to-spam',
    date: '2026-12-25',
    topic: 'Business email',
    title: 'Why your business emails go to spam, and how to fix it',
    metaTitle: 'Why Your Business Emails Go to Spam and How to Fix It',
    description:
      'Check SPF, DKIM and DMARC in two minutes with a message to yourself, then fix the usual causes of business email landing in spam.',
    service: 'email-security',
  },
  {
    slug: 'xero-invoices-going-to-spam',
    date: '2026-12-26',
    topic: 'Business email',
    title: 'Xero invoices going to spam or junk? Four fixes that work today',
    metaTitle: 'Xero Invoices Going to Spam or Junk? Four Fixes That Work',
    description:
      'Xero sends your invoices from its own address, and you cannot change that yet. Four ways to get them seen, and the settings that will not help.',
    service: 'email-security',
  },
  {
    slug: 'wordpress-contact-form-emails-going-to-spam',
    date: '2026-12-27',
    topic: 'Business email',
    title: 'WordPress contact form emails going to spam? Three fixes, in order',
    metaTitle: 'WordPress Contact Form Emails Going to Spam? 3 Fixes',
    description:
      'Your contact form may be losing enquiries. How to test it, the From address mistake most forms make, and how to send through a real mail service.',
    service: 'email-security',
  },
  {
    slug: 'put-your-business-on-google-maps',
    date: '2026-12-28',
    topic: 'Being found on Google',
    title: 'How to put your business on Google Maps and get verified',
    metaTitle: 'How to Put Your Business on Google Maps and Get Verified',
    description:
      'Add your business to Google Maps for free, with or without a shop: the name rule that gets profiles suspended, and how to pass the video verification.',
    service: 'google-business-profile',
  },
  {
    slug: 'someone-is-sending-emails-as-my-business',
    date: '2026-12-29',
    topic: 'Business email',
    title: 'Someone is sending emails pretending to be your business: what to do',
    metaTitle: 'Someone Is Sending Emails From My Business Address: What to Do',
    description:
      'Fake invoices or strange emails in your business name? Find out if you were hacked or copied, what to tell customers today, and how to stop it.',
    service: 'email-security',
  },
  {
    slug: 'website-not-showing-on-google',
    date: '2026-12-30',
    topic: 'Being found on Google',
    title: 'Why your website is not showing on Google, and what to do about it',
    metaTitle: 'Why Is My Website Not Showing on Google? How to Fix It',
    description:
      'Find out in one minute whether Google knows your website exists, then fix the real reason: too new, blocked by a setting, or nothing for people to find.',
    service: 'google-business-profile',
  },
  {
    slug: 'excel-to-web-app',
    date: '2026-12-31',
    topic: 'Running the business',
    title: 'Excel to web app: converter, no-code tool or custom build?',
    metaTitle: 'Excel to Web App: Converter, No-Code Tool or Custom Build?',
    description:
      'Three ways to turn an Excel spreadsheet into a web app, which one fits a calculator, a shared list or a process, and what to clean up before you start.',
    project: 'brickdev-portal',
  },
  {
    slug: 'domain-expired-how-to-get-it-back',
    date: '2027-01-01',
    topic: 'Domains and hosting',
    title: 'Your domain expired: how to get it back, and how long you have',
    metaTitle: 'Domain Expired? How to Get Your Domain Back in Time',
    description:
      'What happens after a domain expires, how many days you have at each stage, what to do if you cannot log in, and how to stop it happening again.',
    service: 'domain-and-business-email',
  },
  {
    slug: 'website-handover-checklist',
    date: '2027-01-02',
    topic: 'Domains and hosting',
    title: 'Website handover checklist: what to get from your developer before the final payment',
    metaTitle: 'Website Handover Checklist for Business Owners',
    description:
      'Everything to collect from your web developer before the last payment: domain, hosting, code, logins, licences and five tests to run on the day.',
    service: 'domain-and-business-email',
  },
  {
    slug: 'google-business-profile-video-verification-failed',
    date: '2027-01-03',
    topic: 'Being found on Google',
    title: 'Google Business Profile video verification failed? Fix the reason, then film once',
    metaTitle: 'Google Business Profile Video Verification Failed? Fix It',
    description:
      'Why Google rejects verification videos, what the video has to prove, how to film it with or without a shop, and what to do when no options are left.',
    service: 'google-business-profile',
  },
  {
    slug: 'dmarc-policy-not-enabled',
    date: '2027-01-04',
    topic: 'Business email',
    title: 'DMARC quarantine/reject policy not enabled: what it means and how to fix it safely',
    metaTitle: 'DMARC Quarantine/Reject Policy Not Enabled: Safe Fix',
    description:
      'What the DMARC policy warning means in plain words, whether you need to act today, and five steps that will not block your own invoices.',
    service: 'email-security',
  },
  {
    slug: 'how-to-stop-double-bookings',
    date: '2027-01-05',
    topic: 'Running the business',
    title: 'How to stop double bookings: five rules and a two-phone test',
    metaTitle: 'How to Stop Double Bookings in Your Business: 5 Rules',
    description:
      'Why double bookings happen, five rules that prevent them without new software, and how to test a booking tool before you trust it.',
    project: 'locappoint',
  },

  // ── Blog, every three days ──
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
    date: '2026-12-26',
    topic: 'Running the business',
    title: 'Has your business outgrown spreadsheets? Seven signs, and what to do next',
    metaTitle: 'Has Your Business Outgrown Spreadsheets? Seven Signs',
    description:
      'Seven signs that spreadsheets are costing you money, when a ready-made app is enough, and when a system built for you makes sense.',
    project: 'brickdev-portal',
  },
  {
    slug: 'booking-app-cost',
    section: 'blog',
    date: '2026-12-29',
    topic: 'Planning a project',
    title: 'How much does a booking app cost? From a $20 tool to a system of your own',
    metaTitle: 'Booking App Development Cost: From a $20 Tool to Custom',
    description:
      'What a booking app or appointment system costs, when a ready-made tool is enough, what pushes the price up, and what to ask before you hire a developer.',
    project: 'locappoint',
  },
  {
    slug: 'do-you-need-a-website-if-you-have-social-media',
    section: 'blog',
    date: '2027-01-01',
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
    date: '2027-01-04',
    topic: 'Getting started',
    title: 'How to choose a web developer: the questions we hope you will not ask',
    metaTitle: 'How to Choose a Web Developer: Questions to Ask First',
    description:
      'A developer explains how to check past work, what to get in writing, how to pay in stages, and the signs that you should walk away.',
    project: 'brickdev-portal',
  },
];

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

export const guidePath = (guide) => `${sectionOf(guide).path}/${guide.slug}`;

export const formatGuideDate = (date) =>
  new Date(`${date}T12:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
