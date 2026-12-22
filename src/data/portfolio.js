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
    cta: 'Get Started',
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
    cta: 'Get Started',
    highlighted: true
  },
  {
    id: 'scale',
    name: 'Scale',
    description: 'Complex systems, multi-feature platforms',
    price: '$7,000+',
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
    cta: 'Get Started',
    highlighted: false
  }
];


// ==========================================================================
// PROCESS
// ==========================================================================

export const process = [
  {
    step: 1,
    title: 'Discovery',
    description: 'We learn about your business, goals, and what success looks like.'
  },
  {
    step: 2,
    title: 'Proposal',
    description: 'You get a clear scope, timeline, and investment breakdown.'
  },
  {
    step: 3,
    title: 'Build',
    description: "We build with weekly updates. You're always in the loop."
  },
  {
    step: 4,
    title: 'Launch',
    description: 'We handle deployment, training, and make sure everything works.'
  },
  {
    step: 5,
    title: 'Support',
    description: '30 days included. Retainers available for ongoing work.'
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