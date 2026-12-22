/**
 * About page content.
 * Known facts only, matching the CV at /cv. No AI vendor names.
 */

export const principles = [
  {
    title: 'Agreed before it is built',
    text: 'You get a written scope with the work, the dates and the price in plain language. We build in milestones, and you see each one working.',
  },
  {
    title: 'Yours when it is done',
    text: 'You keep the code, the accounts and the data. If you leave, you take everything with you.',
  },
  {
    title: 'Still here after launch',
    text: 'Every project includes a support period. We take a small number of clients at a time, so you are not waiting behind a queue.',
  },
];

export const skillGroups = [
  {
    title: 'Building products',
    text: 'Websites, web platforms, Android apps and Windows software, from the database to the last screen.',
    tools: ['PHP and Laravel', 'TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Android', 'Electron'],
    link: { to: '/projects/locappoint', label: 'LocAppoint, on web, Android and WhatsApp' },
  },
  {
    title: 'Payments',
    text: 'Money that is counted once, matched to the right order and never lost between two systems.',
    tools: ['Stripe', 'Paystack', 'Flutterwave', 'Polar', 'USDT', 'Refunds and ledgers'],
    link: { to: '/projects/brickdev-portal', label: 'The invoicing system we run on' },
  },
  {
    title: 'Servers and security',
    text: 'We host what we build. That includes backups we have had to restore from, and did, with nothing lost.',
    tools: ['Linux', 'Docker', 'Coolify', 'Cloudflare', 'Incident response', 'SPF, DKIM and DMARC'],
    link: { to: '/services/email-security', label: 'Email security as a service' },
  },
  {
    title: 'AI, tested properly',
    text: 'Assistants that can only use real data, stop at a spending limit and face simulated customers before real ones.',
    tools: ['LLM APIs', 'Agents with set permissions', 'Evaluation', 'Cost tracking', 'WhatsApp'],
    link: { to: '/projects/locappoint', label: 'How the WhatsApp assistant is tested' },
  },
];

const verify = (id) => `https://work.mercor.com/learn/verify/${id}`;

export const certificates = [
  { name: 'Shaping Safe and Aligned AI', date: 'December 2026', id: 'MRC-2026-CQELMPY8' },
  { name: 'Building better AI with human expertise', date: 'December 2026', id: 'MRC-2026-4EFSNRY8' },
  { name: 'Mastering Model Mechanics', date: 'November 2026', id: 'MRC-2026-SXR4JQKA' },
  { name: 'Introduction to Agents', date: 'November 2026', id: 'MRC-2026-GJ6YSBKB' },
].map((certificate) => ({ ...certificate, issuer: 'Mercor Academy', url: verify(certificate.id) }));
