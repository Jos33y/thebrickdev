/**
 * The Brick Dev - Portfolio Data
 * All project, service, and contact information
 */

// ==========================================================================
// PROJECTS
// ==========================================================================

// Projects have their own file: src/data/projects.js
import { projects } from './projects';


// ==========================================================================
// STATS
// ==========================================================================

export const stats = {
  yearsExperience: '6+',
  completedProjects: '50+',
  happyClients: '31',
};


// ==========================================================================
// SERVICES / PRICING
// ==========================================================================

export const pricing = [
  {
    id: 'starter',
    name: 'Starter',
    description: 'Business websites, landing pages, portfolios',
    price: '$1,500',
    priceNote: 'Starting from',
    timeline: '2-3 weeks',
    includes: [
      'Custom design',
      'Mobile responsive',
      'Contact form',
      'Basic SEO setup',
      'Social media links',
      '30-day support'
    ],
    cta: 'Get started',
    highlighted: false
  },
  {
    id: 'growth',
    name: 'Growth',
    description: 'Management portals, e-commerce, booking systems',
    price: '$3,500',
    priceNote: 'Starting from',
    timeline: '4-6 weeks',
    includes: [
      'Everything in Starter',
      'Custom management dashboard',
      'Client or inventory tracking',
      'Payment integration',
      'Email notifications',
      'Reports and analytics',
      '45-day support'
    ],
    cta: 'Get started',
    highlighted: true
  },
  {
    id: 'scale',
    name: 'Scale',
    description: 'Complex systems, multi-feature platforms',
    price: '$7,000',
    priceNote: 'Starting from',
    timeline: '6-10 weeks',
    includes: [
      'Everything in Growth',
      'Complex business logic',
      'API integrations',
      'Role-based access control',
      'Advanced analytics',
      'Third-party integrations',
      '60-day support'
    ],
    cta: 'Get started',
    highlighted: false
  }
];


/** How a project is paid. The shares must add up to 100 and fit the refund policy. */
export const paymentStages = [
  { share: 40, title: 'To start', text: 'This reserves the time and starts the work.' },
  { share: 30, title: 'When you can try it', text: 'You have the link and you are using it yourself.' },
  { share: 30, title: 'When it goes live', text: 'It works, and the logins are in your hands.' },
];


// ==========================================================================
// PROCESS
// ==========================================================================

export const process = [
  {
    step: 1,
    title: 'Discovery',
    description: 'You show us how the work is done today and what goes wrong.'
  },
  {
    step: 2,
    title: 'Proposal',
    description: 'You get a fixed price, a date and a list of what is included, in writing.'
  },
  {
    step: 3,
    title: 'Build',
    description: 'You get an update every week and a link to try it yourself.'
  },
  {
    step: 4,
    title: 'Launch',
    description: 'We put it live, move your data across and train your team.'
  },
  {
    step: 5,
    title: 'Support',
    description: '30 to 60 days are included, depending on the project. After that, a monthly plan if you want one.'
  }
];


// ==========================================================================
// CONTACT
// ==========================================================================

export const contact = {
  email: 'hello@thebrickdev.com',
  phone: '+2348162438553',
  whatsapp: '+2348162438553',
  telegram: '@jos3333y',
  timezone: 'GMT+1',
  social: {
    linkedin: 'https://www.linkedin.com/in/joseph-lagbalu/',
    github: 'https://github.com/Jos33y',
    instagram: 'https://www.instagram.com/the_brickdev/',
    twitter: 'https://x.com/boy__programmer',
    telegram: 'https://t.me/jos3333y',
    upwork: 'https://www.upwork.com/freelancers/~01fc04df6c73d0b430'
  }
};


// ==========================================================================
// DEFAULT EXPORT
// ==========================================================================

export default {
  projects,
  stats,
  pricing,
  process,
  contact
};