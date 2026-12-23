/**
 * Projects - home page cards and /projects/<id> pages
 *
 * To add a project: add one entry here. The home page card, the page, the
 * sitemap entry and the structured data all come from it.
 *
 * Rules for this copy: known facts only. No client revenue, user counts or
 * order numbers. Nothing about past security problems on a client site.
 * Screenshots must not show real income, clients or personal data.
 *
 * outcomes - three short lines for the home page card
 * page     - everything on the project page
 */

export const projects = [
  {
    id: 'locappoint',
    name: 'LocAppoint',
    url: 'https://locappoint.com',
    category: 'Booking platform',
    status: 'live',
    tagline: 'Free at 15:30. Booked at 15:31.',
    description:
      'A booking platform for local services in Portugal and Nigeria: website, Android app, WhatsApp, video calls and payments.',
    outcomes: [
      'Clients book on the web, in the Android app or on WhatsApp',
      'One booking engine, so no channel can double-book',
      'Payments go straight to the business, in two countries',
    ],
    techStack: ['React 19', 'PostgreSQL', 'Supabase', 'Android', 'WhatsApp'],
    screenshot: '/projects/locappoint_home.webp',
    page: {
      metaTitle: 'LocAppoint: booking platform for local services | The Brick Dev Studios',
      metaDescription:
        'How we built LocAppoint, a booking platform for Portugal and Nigeria with a website, Android app, WhatsApp booking, video calls and payments on one booking engine.',
      title: 'LocAppoint: one diary for every way a client books',
      intro:
        'LocAppoint lets people book barbers, salons, therapists and other local services in Portugal and Nigeria. They can use the website, the Android app or a WhatsApp message, and every booking lands in the same diary.',
      facts: [
        { label: 'Role', value: 'Design and all engineering' },
        { label: 'Since', value: 'August 2025' },
        { label: 'Markets', value: 'Portugal and Nigeria' },
        { label: 'Platforms', value: 'Web, Android, WhatsApp' },
      ],
      problem: [
        'Small service businesses take bookings by phone, WhatsApp and Instagram, often while they are with a client. Messages are missed and the same hour is promised twice.',
        'A second diary would make that worse. Every channel had to write to the same one, under the same rules.',
      ],
      built: [
        { title: 'One booking engine', text: 'The website, the app, WhatsApp and the owner all go through the same rules in the database. None of them can double-book, book outside opening hours or change a price.' },
        { title: 'Booking by WhatsApp', text: 'An assistant that understands English, Portuguese and Nigerian Pidgin. It reads times and prices from the real diary and cannot make them up. Owners accept bookings in the same chat.' },
        { title: 'Payments in two countries', text: 'Stripe in Portugal and Paystack in Nigeria. The money goes to the business\u2019s own account and does not pass through the platform.' },
        { title: 'Calls and chat', text: 'A private video room for online bookings and a chat for each booking, so nobody has to share a phone number.' },
        { title: 'The Android app', text: 'Downloads from locappoint.com, with push notifications and the same account as the website.' },
      ],
      care: {
        title: 'How we keep it honest',
        items: [
          '57 browser test suites with 9,019 checks run against every release.',
          'The WhatsApp assistant is tested by 30 simulated customers who make typing mistakes, change their minds and try to trick it. Rules check each reply and a second model reviews it.',
          'It has a daily spending limit and a limit for each phone number, so a bad day cannot become a large bill.',
          'Contact details are closed off in the database itself and not only hidden on the screen.',
        ],
      },
      related: ['toolvine', 'trovarcis'],
      service: 'custom-booking-system',
    },
  },
  {
    id: 'cart-and-keep',
    name: 'Cart & Keep',
    url: 'https://cartandkeep.com',
    category: 'Online shop and portal',
    status: 'live',
    tagline: 'Find it. Love it. Keep it.',
    description: 'An online shop for a UK seller, with a private portal where the owner runs it.',
    outcomes: [
      'A shop and a portal that share one set of records',
      'Nothing is published or priced without the owner',
    ],
    techStack: ['React', 'Node.js', 'PostgreSQL', 'Stripe', 'eBay APIs'],
    screenshot: '/projects/cartandkeep_home.webp',
    page: {
      metaTitle: 'Cart & Keep: online shop and owner portal | The Brick Dev Studios',
      metaDescription:
        'How we built Cart & Keep, a UK online shop with guest checkout, order tracking and a private portal that prepares listings and leaves every decision to the owner.',
      title: 'Cart & Keep: a shop, and the portal that runs it',
      intro:
        'Cart & Keep is a UK shop that sells on its own website and on eBay. We built the storefront customers see and the private portal where the owner manages products, orders and listings.',
      facts: [
        { label: 'Client', value: 'Retailer, United Kingdom' },
        { label: 'Since', value: 'July 2026' },
        { label: 'Work', value: 'Shop, portal, hosting' },
        { label: 'Payments', value: 'Card and Apple Pay' },
      ],
      problem: [
        'Selling in two places usually means doing everything twice: two sets of listings, two lists of orders and a spreadsheet to join them.',
        'The owner needed one place to work from, and a shop of her own beside the marketplace.',
      ],
      built: [
        { title: 'The storefront', text: 'Shelves by category, search, saved items, guest checkout, order tracking and a form where customers can ask for something that is not in stock.' },
        { title: 'The owner portal', text: 'Products, orders, customer messages, offers, receipts and packing slips in one place.' },
        { title: 'A listing assistant', text: 'It prepares listings and checks them for gaps. It cannot publish, reject or price anything. The owner decides.' },
        { title: 'The emails', text: 'Every message a customer gets from order to delivery, sent once even when a payment notice arrives twice.' },
      ],
      care: {
        title: 'When a page became slow',
        items: [
          'One portal page was taking 2.8 seconds to load its data. We traced it to an access check that ran again for every row and rewrote it to run once.',
          'The same page now gets its data in 13 milliseconds.',
          'Before it went live, 1,640 access checks showed that everybody could still see exactly what they should, and nothing more.',
        ],
      },
      related: ['remvo', 'blacktribe-fashion'],
      service: 'custom-ecommerce-website',
    },
  },
  {
    id: 'blacktribe-fashion',
    name: 'BlackTribe Fashion',
    url: 'https://blacktribefashion.com',
    category: 'E-commerce',
    status: 'live',
    tagline: 'Redefining luxury.',
    description: 'A Lagos fashion brand founded in 2017, rebuilt online in 2026 with its own magazine.',
    outcomes: [
      'The owner runs the shop from a phone',
      'A magazine system for the web and for print',
    ],
    techStack: ['React', 'Express 5', 'PostgreSQL', 'Paystack', 'Docker'],
    screenshot: '/projects/blacktribe_home.webp',
    page: {
      metaTitle: 'BlackTribe Fashion: online store and magazine | The Brick Dev Studios',
      metaDescription:
        'How we rebuilt the BlackTribe Fashion store in 2026: checkout, a 21-screen admin that works from a phone, a magazine system and a verified Google profile.',
      title: 'BlackTribe Fashion: a store, a till and a magazine',
      intro:
        'BlackTribe is a Lagos fashion brand founded in 2017, with a store in Lekki. We have run its website since 2023, and in March 2026 we redesigned and rebuilt it from the ground up.',
      facts: [
        { label: 'Client', value: 'Fashion brand, Lagos' },
        { label: 'Since', value: 'April 2023' },
        { label: 'Rebuilt', value: 'March 2026' },
        { label: 'Work', value: 'Design, store, admin, hosting' },
      ],
      problem: [
        'The brand had outgrown its first website. The owner works from an iPhone, sells in the store as well as online, and wanted the site to feel like the clothes.',
        'The bank transfer confirmation can also take up to ten minutes to arrive. In that gap customers wonder whether they have paid, and try again.',
      ],
      built: [
        { title: 'The store', text: 'Colours and sizes with their own stock, pre-orders, a lookbook, search, and sign-in with an email code in place of a password.' },
        { title: 'A calm payment step', text: 'The customer sees that the payment is being confirmed. If they need to, they can finish on another device with a link that lasts 48 hours.' },
        { title: 'The admin', text: '21 screens for products, orders, discounts, staff permissions and sales in the store, with a receipt image for walk-in customers.' },
        { title: 'The magazine', text: '13 page templates that the owner fills in. The same pages appear on the site, turn like a real magazine and print on A4. Two issues are published.' },
        { title: 'Being found', text: 'Pages that search engines can read in full, a Journal for longer articles, and a Google Business Profile verified in November 2026.' },
      ],
      care: {
        title: 'The parts that had to be right',
        items: [
          'Every price is worked out again on the server. The number the browser sends is never trusted.',
          'An order is confirmed once, even when the payment provider sends the same notice several times.',
          'The payment code loads only when somebody pays, which keeps 834 KB off every other page.',
          'Grey text meets the strictest contrast level, WCAG AAA.',
        ],
      },
      related: ['hairbytimablaq', 'cart-and-keep'],
      service: 'custom-ecommerce-website',
    },
  },
  {
    id: 'hairbytimablaq',
    name: 'HairByTimaBlaq',
    url: 'https://hairbytimablaq.com',
    category: 'E-commerce',
    status: 'live',
    tagline: 'Welcome, Queens!',
    description: 'A human hair store that sells across five countries, with a shop in The Gambia.',
    outcomes: [
      'Sells in several currencies across five countries',
      'Order online and collect at the store in The Gambia',
    ],
    techStack: ['React 19', 'Express', 'Supabase', 'TanStack Query', 'Zustand'],
    screenshot: '/projects/hairbytimablaq_home.webp',
    page: {
      metaTitle: 'HairByTimaBlaq: multi-currency hair store | The Brick Dev Studios',
      metaDescription:
        'How we built HairByTimaBlaq, a multi-currency online store for human hair that sells to customers in the US, UK, Nigeria, Portugal and The Gambia.',
      title: 'HairByTimaBlaq: one hair store, five countries',
      intro:
        'HairByTimaBlaq sells human hair extensions, wigs and closures to customers in the US, the UK, Nigeria, Portugal and The Gambia, where it also has a store. We built the website and the admin behind it, and we host both.',
      facts: [
        { label: 'Client', value: 'Hair retailer, The Gambia' },
        { label: 'Since', value: 'August 2024' },
        { label: 'Countries', value: 'Five' },
        { label: 'Work', value: 'Store, admin, hosting' },
      ],
      problem: [
        'The customers are in different countries, with different currencies and different ways to pay. A single price in a single currency loses most of them.',
        'The owner also had to be able to run the shop day to day without a developer in the middle.',
      ],
      built: [
        { title: 'The store', text: 'Categories, quick view, wishlist, offers and a hair care guide that helps customers look after what they bought.' },
        { title: 'Several currencies', text: 'Customers switch currency at the top of any page and see every price in it.' },
        { title: 'Orders customers can follow', text: 'Order history, order tracking, and pickup at the store in The Gambia.' },
        { title: 'The admin', text: 'Products, orders and customers in one place, so the owner runs the shop without us.' },
      ],
      care: {
        title: 'Moving house without closing the shop',
        items: [
          'We moved the store from a rented platform to our own servers. All 40 parts of its server code ran unchanged on both, so there was a way back at every step.',
          'The hosting cost was cut in half.',
        ],
      },
      related: ['blacktribe-fashion', 'cart-and-keep'],
      service: 'custom-ecommerce-website',
    },
  },
  {
    id: 'toolvine',
    name: 'Toolvine Mentors',
    url: 'https://toolvinementors.com',
    category: 'Nonprofit platform',
    status: 'live',
    tagline: 'Raising Godly mentors and leaders.',
    description:
      'A mentoring platform and public website for a Nigerian nonprofit, built with partner consultancy BA CourtHouse.',
    outcomes: [
      'Mentors, mentees and administrators in one place',
      'Private notes stay private, by rules in the database',
    ],
    techStack: ['React 18', 'PostgreSQL', 'Supabase', 'Docker'],
    screenshot: '/projects/toolvine_home.webp',
    page: {
      metaTitle: 'Toolvine: mentoring platform for a nonprofit | The Brick Dev Studios',
      metaDescription:
        'How we built the Toolvine mentoring platform for a Nigerian nonprofit: pairings, meetings, private notes, a resource library and a public website. Live since August 2026.',
      title: 'Toolvine: a mentoring programme that runs on one platform',
      intro:
        'Toolvine Mentors and Leaders Initiative is a Christian mentoring nonprofit in Ibadan, Nigeria. We designed and built its platform and its public website, working with the consultancy BA CourtHouse. It went live in August 2026.',
      facts: [
        { label: 'Client', value: 'Nonprofit, Ibadan, Nigeria' },
        { label: 'Partner', value: 'BA CourtHouse' },
        { label: 'Live since', value: 'August 2026' },
        { label: 'Work', value: 'Design, platform, website, hosting' },
      ],
      problem: [
        'The programme pairs mentors with mentees and follows them over time. That needs a record of who meets whom, what was agreed and what comes next.',
        'Mentoring also depends on trust. What a mentor writes about a mentee must not reach the mentee, or anybody else, by accident.',
      ],
      built: [
        { title: 'Pairings and meetings', text: 'Matching by the team, meeting requests that can be accepted or declined with a reason, notes, and action items that ask what was done.' },
        { title: 'Three roles', text: 'Administrator, mentor and mentee. One person can hold more than one role and still land in the right place.' },
        { title: 'A resource library', text: 'Files, links and videos in six chapters, each marked public or members only.' },
        { title: 'Reminders with manners', text: 'Automatic emails with quiet hours, a limit for each person and one press to stop them.' },
        { title: 'The public website', text: 'Eleven public pages, with a home page that always shows the next real gathering, so an old date never stays up.' },
      ],
      care: {
        title: 'The parts that had to be right',
        items: [
          'Who may read what is decided in the database, with 64 access rules, so a mistake on a screen cannot expose a private note.',
          'Every change to the database was tried on a separate copy before it reached the live one.',
          'Built to the WCAG 2.1 AA accessibility standard: contrast measured, keyboard use checked and tested with three screen readers.',
          'Plain code with no heavy framework, so a nonprofit without its own engineers can hand it to the next person.',
        ],
      },
      related: ['locappoint', 'brickdev-portal'],
      service: 'custom-client-portal',
    },
  },
  {
    id: 'brickdev-portal',
    name: 'Business Management System',
    url: null,
    category: 'Management portal',
    status: 'live',
    tagline: 'Run your business from one dashboard.',
    description: 'The system we built to run our own studio, from first contact to the paid invoice.',
    outcomes: [
      'Prospects, clients, invoices and payments together',
      'Clients open and pay an invoice without an account',
    ],
    techStack: ['React 19', 'Express', 'Supabase', 'Recharts', 'Resend'],
    screenshot: '/projects/brickdev_portal_demo.webp',
    screenshotNote: 'Demo data',
    page: {
      metaTitle: 'Business management system | The Brick Dev Studios',
      metaDescription:
        'How we built the system that runs our own studio: prospects, clients, invoices in four currencies, online payment and automatic matching of payments to invoices.',
      title: 'The system we built to run our own studio',
      intro:
        'Before we ask a client to run a business on our software, we run ours on it. This system follows the work from the first message to the paid invoice, and it is the pattern for the portals we build for others.',
      facts: [
        { label: 'Type', value: 'Our own system' },
        { label: 'Currencies', value: 'USD, EUR, GBP, NGN' },
        { label: 'Payments', value: 'Card, bank transfer, USDT' },
        { label: 'Access', value: 'Private' },
      ],
      problem: [
        'Our clients pay in four currencies, by card, bank transfer and crypto. With spreadsheets, somebody has to remember which payment belongs to which invoice.',
        'We wanted the invoice, the payment and the fee in one record, and a dashboard that is right without anybody updating it.',
      ],
      built: [
        { title: 'Prospects', text: 'A board that shows where each conversation stands, with emails and follow-up dates.' },
        { title: 'Invoices', text: 'Created, turned into a PDF and emailed from one screen. The client opens a private link and pays, with no account.' },
        { title: 'Payments', text: 'Card payments are matched to the invoice automatically. Bank and crypto payments are recorded beside them.' },
        { title: 'Fees', text: 'A calculator that includes the provider\u2019s percentage, fixed charges and VAT, so the price quoted and the amount charged always agree.' },
      ],
      care: {
        title: 'The parts that had to be right',
        items: [
          'A payment notice is checked with the payment provider before anything is recorded.',
          'The same notice arriving twice is recorded once.',
          'Every notice is kept, including the ones we refuse, so each entry can be traced.',
        ],
      },
      related: ['cart-and-keep', 'opsyn-tech'],
      service: 'custom-client-portal',
    },
  },
  {
    id: 'trovarcis',
    name: 'Trovarcis',
    url: 'https://trovarci.sh',
    category: 'Email software',
    status: 'live',
    tagline: 'Email tools on the web, on Windows and in Chrome.',
    description:
      'Our own product. Six web tools that check domains, addresses and messages before you send, and Trovarcis Sender, a Windows app that sends bulk email through accounts you already have.',
    outcomes: [
      'Six web tools, a Windows app and a Chrome extension',
      'Live and taking payments by card and crypto',
      'Lists and email passwords stay on the user\u2019s computer',
    ],
    techStack: ['React Router 7', 'Node.js', 'PostgreSQL', 'Electron', 'Chrome extension'],
    screenshot: '/projects/trovarcis_home.webp',
    page: {
      metaTitle: 'Trovarcis: email software for web and Windows | The Brick Dev Studios',
      metaDescription:
        'How we built Trovarcis: six email checking tools, a Windows bulk email app and a Chrome extension, with one credit system behind them. Live and taking payments.',
      title: 'Trovarcis: email software for the web and Windows',
      intro:
        'Trovarcis helps people send email that arrives. It checks the domain, the list and the message first, then sends through accounts the user already has. It is our own product, so we designed it, built it and run it.',
      facts: [
        { label: 'Type', value: 'Our own product' },
        { label: 'Since', value: 'March 2026' },
        { label: 'Platforms', value: 'Web, Windows, Chrome' },
        { label: 'Languages', value: 'English and French' },
      ],
      problem: [
        'Most bulk email services charge every month and keep a copy of your list. When mail lands in spam, they rarely tell you why.',
        'We wanted the opposite: pay once, keep your list on your own computer, and see the reason behind every failed message.',
      ],
      built: [
        { title: 'Six web tools', text: 'A domain checker for SPF, DKIM, DMARC and blocklists, a DNS record generator, an SMTP tester, an email verifier, a phone number verifier and a spam score for drafts.' },
        { title: 'Trovarcis Sender', text: 'A Windows app that sends campaigns through Gmail, Outlook, Amazon SES or any SMTP server, keeps each account inside its own limits and continues where it stopped.' },
        { title: 'A Chrome extension', text: 'Checks the domain of the open tab in one click, with only three permissions.' },
        { title: 'Reports people can use', text: 'Every failed message shows the reason the receiving server gave, and the report exports to a spreadsheet.' },
      ],
      care: {
        title: 'The parts that had to be right',
        items: [
          'Credits are counted in whole cents and taken before the work starts, so a balance can never go below zero. A check that costs us nothing to run gives its credit back.',
          'The app checks its licence offline after the first activation. The server and the app run the same set of licence tests, so one cannot change without the other.',
          'One-click unsubscribe is built in, and a do-not-send list is checked before every message.',
          'The message score comes from an LLM API with a fixed answer format, and the total is checked against its own parts so the result always adds up.',
        ],
      },
      related: ['remvo', 'locappoint'],
      service: 'email-security',
    },
  },
  {
    id: 'remvo',
    name: 'Remvo',
    url: 'https://remvo.app',
    category: 'Tool for eBay sellers',
    status: 'live',
    tagline: 'Stop typing eBay listings by hand.',
    description:
      'A product link or barcode goes in and a finished eBay listing comes out in about 20 seconds.',
    outcomes: [
      'A finished listing in about 20 seconds, for $0.30',
      'Up to 500 products at a time, on seven eBay sites',
    ],
    techStack: ['React 19', 'Node.js', 'PostgreSQL', 'eBay APIs', 'LLM API'],
    screenshot: '/projects/remvo_home.webp',
    page: {
      metaTitle: 'Remvo: eBay listing tool | The Brick Dev Studios',
      metaDescription:
        'How we built Remvo, a pay-per-use tool that turns a barcode or product link into a finished eBay listing in about 20 seconds, one at a time or 500 at once.',
      title: 'Remvo: a finished eBay listing in about 20 seconds',
      intro:
        'Remvo takes a barcode, a product link or a spreadsheet and returns the title, category, item details, parcel size, description and a price based on live eBay listings. The seller checks it and publishes it.',
      facts: [
        { label: 'Type', value: 'Our own product' },
        { label: 'Since', value: 'March 2026' },
        { label: 'eBay sites', value: 'Seven' },
        { label: 'Price', value: '$0.30 a listing, no subscription' },
      ],
      problem: [
        'Writing one good eBay listing by hand means finding the category, filling in a dozen item details, measuring the parcel and checking what others charge. For a seller with a pallet of stock, that is days of typing.',
        'A tool that guesses is worse than no tool, because the seller pays for the mistake in returns. The facts had to come from real sources.',
      ],
      built: [
        { title: 'The listing engine', text: 'Six steps, shown to the seller as they happen. The category and the allowed values come from eBay. The writing comes last.' },
        { title: 'Prices from real listings', text: 'The suggested price is worked out from live listings of the same product. The language model never chooses it.' },
        { title: 'Bulk listing', text: 'Up to 500 products from a spreadsheet. Each line is checked first, and the seller gets a drafts file to upload to eBay.' },
        { title: 'Fee calculators', text: 'Calculators for eBay in the US and the UK, checked against eBay\u2019s own examples to the penny.' },
      ],
      care: {
        title: 'The parts that had to be right',
        items: [
          'Credits are taken in one step with the job. If a listing fails, they go back to where they came from, exactly once.',
          'What eBay requires and Remvo could not find is shown as missing. It is never invented.',
          '469 automated tests. Many are named after a real listing that once came out wrong, so the same mistake cannot return.',
          'Remvo never asks for the seller\u2019s eBay login.',
        ],
      },
      related: ['cart-and-keep', 'trovarcis'],
    },
  },
  {
    id: 'opsyn-tech',
    name: 'Opsyn Technologies',
    url: 'https://opsyn.tech',
    category: 'Business website',
    status: 'live',
    tagline: 'We install. We maintain. We deliver.',
    description: 'A website and invoicing system for an installation company in Nigeria.',
    outcomes: [
      'Two lines of work explained on one page',
      'Clients and invoices managed behind the same site',
    ],
    techStack: ['React 19', 'Vite', 'Supabase', 'Recharts', 'jsPDF'],
    screenshot: '/projects/opsyn_home.webp',
    page: {
      metaTitle: 'Opsyn Technologies: website and invoicing | The Brick Dev Studios',
      metaDescription:
        'How we built the Opsyn Technologies website: a clear page for a vehicle and electrical installation company in Nigeria, with client records and invoices behind it.',
      title: 'Opsyn Technologies: a website with the office behind it',
      intro:
        'Opsyn installs car trackers, alarms and stereos, and solar systems, CCTV and electric fencing, for homes and businesses across Nigeria. We built the public website and the private side where the company keeps its clients and invoices.',
      facts: [
        { label: 'Client', value: 'Installation company, Nigeria' },
        { label: 'Work', value: 'Website, client records, invoices' },
        { label: 'Status', value: 'Live' },
      ],
      problem: [
        'The company does two kinds of work for two kinds of customer. A visitor has to see within seconds that they are in the right place.',
        'Behind the counter, clients and invoices needed a proper home too.',
      ],
      built: [
        { title: 'The website', text: 'One page that leads with what the company does, lists both lines of work and puts a call or an email one tap away.' },
        { title: 'Client records', text: 'A private area, behind a login, with every client in one place.' },
        { title: 'Invoices', text: 'Made in seconds from the client record and saved as a PDF.' },
      ],
      care: null,
      related: ['brickdev-portal', 'toolvine'],
      service: 'google-business-profile',
    },
  },
  {
    id: 'novapay',
    name: 'NovaPay',
    url: null,
    category: 'Fintech',
    status: 'development',
    tagline: 'Send money across Africa sharp sharp.',
    description:
      'The design and frontend for a marketplace where people in Nigeria, Ghana and Ivory Coast exchange money through verified local merchants.',
    outcomes: [
      '21 pages designed and built',
      'Escrow and dispute rules specified before any money moves',
      'A new country is a setting, not a rebuild',
    ],
    techStack: ['React', 'Vite', 'Design system'],
    screenshot: '/projects/novapay_home.webp',
    screenshotNote: 'Sample figures',
    page: {
      metaTitle: 'NovaPay: fintech product design and frontend | The Brick Dev Studios',
      metaDescription:
        'Product design, frontend and technical specification for NovaPay, a currency marketplace for Nigeria, Ghana and Ivory Coast with escrow and dispute rules.',
      title: 'NovaPay: designing a safer way to exchange money',
      intro:
        'NovaPay is planned as a marketplace where people in Nigeria, Ghana and Ivory Coast exchange currency through verified local merchants. We designed the product, built the frontend and specified how the money side should work.',
      facts: [
        { label: 'Client', value: 'Fintech, West Africa' },
        { label: 'Year', value: '2026' },
        { label: 'Stage', value: 'Design and frontend' },
        { label: 'Countries planned', value: 'Nigeria, Ghana, Ivory Coast' },
      ],
      problem: [
        'People already exchange money with strangers in chat groups, and trust is the weak point. Somebody has to pay first.',
        'The product had to remove that risk while never holding people\u2019s cash itself.',
      ],
      built: [
        { title: 'The frontend', text: '21 pages in React, with a design system and icons drawn for the product.' },
        { title: 'The escrow design', text: 'A specification in which the value sits in escrow until the trade is settled. The platform never holds cash.' },
        { title: 'The safety rules', text: 'Specified after studying how disputes go wrong elsewhere: a dispute stops the clock, bank account names are checked before a payout, and new merchants have limits.' },
        { title: 'Room to grow', text: 'Countries, currencies and payment methods are designed as settings, so opening a new route does not need new code.' },
      ],
      care: null,
      related: ['locappoint', 'remvo'],
    },
  },
];

export const projectById = Object.fromEntries(projects.map((project) => [project.id, project]));

export const projectPath = (id) => `/projects/${id}`;

export default projects;
