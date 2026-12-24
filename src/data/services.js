/**
 * Service pages - content for /services/<slug>
 *
 * To add a service page: add one entry here. The route, the sitemap entry,
 * the structured data, the home page card and the footer link all come from it.
 *
 * To hide a page: add hidden: true to its entry. It then has no route, no card,
 * no footer link and no sitemap entry. Remove the line to bring it back.
 *
 * group: 'build' puts a page with the larger projects. The others are setup jobs.
 * wide: true gives the page a full-width card on the home page.
 * reads: extra guides and posts to list on the page.
 * fixedPrice: true shows the price without "From".
 * price is the lowest published price in US dollars. It must match the pricing
 * section on the home page (src/data/portfolio.js).
 *
 * panel.rows: big is the short answer in large type, value explains it.
 * includes: icon is a name from BrickIcon.jsx.
 * The drawing at the top has the slug as its name in Drawing.jsx.
 *
 * Rules for this copy: known facts only, no prices until they are confirmed,
 * no promises about rankings, plain words.
 */

const allServices = [
  {
    slug: 'custom-booking-system',
    icon: 'booking',
    group: 'build',
    name: 'Custom booking systems',
    footerLabel: 'Booking systems',
    card: 'One diary for every way a customer books, with your own rules for people, rooms, prices and payments.',
    metaTitle: 'Custom Booking System Development | The Brick Dev Studios',
    metaDescription:
      'Custom booking systems from $3,500, built around your rules: staff, rooms, prices, deposits and reminders. No double bookings, no fee per booking.',
    title: 'A booking system that follows your rules',
    intro:
      'Ready-made booking tools are good until a booking needs a person, a room and a machine to be free together, or a price that depends on the answers. We build the system for businesses that have reached that point. Your customers book on your own website, and every booking lands in one diary.',
    price: 3500,
    panel: {
      title: 'Before you ask',
      rows: [
        { label: 'Price', big: 'From $3,500', value: 'A fixed price in writing before work starts' },
        { label: 'Time', big: '4 to 6 weeks', value: 'For most systems' },
        { label: 'How you pay', big: '40%, 30%, 30%', value: 'To start, when you can try it, and when it goes live' },
        { label: 'After launch', big: '45 days', value: 'Support included' },
        { label: 'Fee per booking', big: 'None from us', value: 'Your payment provider charges its normal fee' },
      ],
    },
    includesTitle: 'What we can build into it',
    includes: [
      { icon: 'booking', title: 'One diary', text: 'The website, the phone and the front desk all write to the same place. When two people press the button for the same hour, one gets it and the other is told at once.' },
      { icon: 'rules', title: 'Your real rules', text: 'Length of each service, time to clean or travel, who can do what, which rooms and machines are needed, opening hours and holidays.' },
      { icon: 'cost', title: 'Prices that depend on something', text: 'Different prices by day, by person, by size or by the answers a customer gives, worked out by the system and not in somebody\u2019s head.' },
      { icon: 'card', title: 'Deposits and payments', text: 'Card payments go to your own account. You decide what is paid now, what is paid later and what happens when somebody cancels.' },
      { icon: 'note', title: 'Confirmations and reminders', text: 'Messages when a booking is made, changed or close. Your customers can move or cancel a booking without calling, inside the limits you set.' },
      { icon: 'phone', title: 'Your side of it', text: 'A calendar for you and your team that works on a phone, with different access for the owner, the front desk and each member of staff.' },
    ],
    note: {
      title: 'When you do not need us',
      paragraphs: [
        'If you take simple appointments, with one person, one length and one price, a ready-made tool for about $20 a month will serve you well. We will tell you so.',
        'A custom system makes sense when the tool makes you say no to customers, when staff keep a second diary beside it, or when the fee on every booking has become a real cost.',
      ],
    },
    steps: [
      { title: 'You describe a normal day', text: 'Services, how long each takes, who does it and what must be free at the same time. One page is enough.' },
      { title: 'You get a fixed price', text: 'With a list of what is included and what is not, and what it will cost to run each month.' },
      { title: 'You try it early', text: 'We send a link you can open on your own phone while we build. You try to break the diary before your customers do.' },
      { title: 'We go live together', text: 'We move your coming bookings across, show your team how it works and stay close for the first 45 days.' },
    ],
    proof: {
      text: 'We built LocAppoint, a booking platform for barbers, salons, therapists and other local services in Portugal and Nigeria. People book on the web, in the Android app or by WhatsApp, and one booking engine stops any of them from taking the same hour twice. Every release is checked by 57 browser test suites.',
      project: 'locappoint',
      linkText: 'See how LocAppoint was built',
    },
    faqs: [
      { q: 'How much does a custom booking system cost?', a: 'Ours start from $3,500. Several locations, a mobile app or links to other software move the price up, and larger systems start from $7,000. You get a fixed price in writing first.' },
      { q: 'Can it work with the website I already have?', a: 'Usually, yes. We can add the booking pages to your present site and keep the rest as it is.' },
      { q: 'Can you move the bookings and customers from my old tool?', a: 'Yes, if the tool lets you export them. We test the move on a copy first.' },
      { q: 'Do I own the system?', a: 'Yes. When the final invoice is paid, the custom work is yours. The domain, the payment account and the logins are in your name from the start.' },
      { q: 'You are in Lagos. How do we work together?', a: 'By call, email and WhatsApp, with a link you can open to see progress. Lagos is one hour ahead of London in winter and six ahead of New York, so there is time every working day to talk.' },
    ],
    related: ['custom-client-portal', 'custom-ecommerce-website'],
    message: 'Hello, I would like to talk about a booking system for my business.',
    cta: { title: 'Tell us how your bookings work today', text: 'Send your services, how long each takes and what goes wrong. We will tell you if you need a $20 tool or your own system.' },
  },
  {
    slug: 'custom-client-portal',
    icon: 'portal',
    group: 'build',
    name: 'Client portals and business systems',
    footerLabel: 'Client portals',
    card: 'One place for customers, jobs, invoices and payments, with a private login for your team and your clients.',
    metaTitle: 'Custom Client Portal Development | The Brick Dev Studios',
    metaDescription:
      'Custom client portals and business systems from $3,500. Customers, jobs, invoices and payments in one place. Each person sees only what they should.',
    title: 'Your whole business in one place, not in five spreadsheets',
    intro:
      'We build private systems for businesses that have outgrown spreadsheets and message threads. Your team sees customers, jobs, invoices and payments in one place. Your clients log in to see their own, and stop calling to ask.',
    price: 3500,
    panel: {
      title: 'Before you ask',
      rows: [
        { label: 'Price', big: 'From $3,500', value: 'From $7,000 with several roles and links to other software' },
        { label: 'Time', big: '4 to 6 weeks', value: '6 to 10 for a larger system' },
        { label: 'How you pay', big: '40%, 30%, 30%', value: 'To start, when you can try it, and when it goes live' },
        { label: 'After launch', big: '45 to 60 days', value: 'Support included' },
        { label: 'Fee per user', big: 'None from us', value: 'Add your whole team' },
      ],
    },
    includesTitle: 'What we can build into it',
    includes: [
      { icon: 'people', title: 'Customers and jobs', text: 'Who they are, what they asked for, what was agreed and what happens next, so that anybody on the team can answer the phone.' },
      { icon: 'invoice', title: 'Invoices and payments', text: 'Create an invoice, send it and see when it is paid. A client can open and pay one from a private link, with no account.' },
      { icon: 'lock', title: 'A login for your clients', text: 'They see their own documents, invoices and progress, and nothing that belongs to anybody else.' },
      { icon: 'yours', title: 'Different access for each role', text: 'Owner, manager, staff and client. The rules are kept in the database, so a private note stays private even if a screen has a mistake.' },
      { icon: 'chart', title: 'Numbers you can trust', text: 'What came in, what is owed and what is late, taken from the records themselves and not typed in at the end of the month.' },
      { icon: 'running', title: 'Your old spreadsheets', text: 'We clean them, import them and check the totals with you before anybody depends on the new system.' },
    ],
    note: {
      title: 'When you do not need us',
      paragraphs: [
        'Accounting, payroll and simple customer lists are already solved by good ready-made software. Buy those. Many of them also have a client login that is switched off, so look there first.',
        'Build when the way you work is the reason people choose you, and no tool lets you work that way.',
      ],
    },
    steps: [
      { title: 'Show us the spreadsheet', text: 'With private details removed. It tells us more about your business than a long meeting.' },
      { title: 'We agree the first version', text: 'The two or three things that cost you the most time, with a fixed price in writing.' },
      { title: 'You use it early', text: 'Your team tries it with real work while we build, and we change what gets in their way.' },
      { title: 'We move you across', text: 'Old records in, team trained, logins handed over. The spreadsheet stays as a backup until you trust the new one.' },
    ],
    proof: {
      text: 'We run our own studio on a system we built: prospects, clients, invoices in four currencies and payments. For Toolvine, a mentoring nonprofit, we built a platform where 64 access rules in the database decide who may read what. For Cart & Keep, a UK shop, we built the private portal where the owner manages products and orders.',
      project: 'brickdev-portal',
      linkText: 'See the system we run on',
      more: ['toolvine', 'cart-and-keep'],
    },
    faqs: [
      { q: 'How much does a custom client portal cost?', a: 'Ours start from $3,500. The number of roles, online payments and links to other software move the price. Systems with several roles usually start from $7,000.' },
      { q: 'Can it connect to the software we already use?', a: 'Often, yes, if that software allows it. Tell us the names and we check before we give you a price.' },
      { q: 'Is our data safe?', a: 'Each person can read only what their role allows, and the database enforces that. The connection is encrypted and backups are part of the plan we agree with you.' },
      { q: 'What does it cost after launch?', a: 'Hosting and any care plan you choose. You see the monthly figure before you agree to anything, and there is no fee from us for each user.' },
      { q: 'Do we own it?', a: 'Yes. When the final invoice is paid, the custom work belongs to you, and you can take it to another developer.' },
    ],
    related: ['custom-booking-system', 'custom-ecommerce-website'],
    message: 'Hello, I would like to talk about a portal or a management system for my business.',
    cta: { title: 'What does your team copy by hand every day?', text: 'Tell us that one thing. We will say if a ready-made tool can do it or if it is worth building.' },
  },
  {
    slug: 'custom-ecommerce-website',
    icon: 'store',
    group: 'build',
    name: 'Custom online stores',
    footerLabel: 'Online stores',
    card: 'Your own store and the admin behind it, for sellers who have outgrown Shopify or need one system for everything.',
    metaTitle: 'Custom Ecommerce Website Development | The Brick Dev Studios',
    metaDescription:
      'Custom ecommerce websites from $3,500: your own store, checkout and admin, in several currencies if you need them. No monthly fee for every feature.',
    title: 'An online store built around the way you sell',
    intro:
      'We build online stores for brands and sellers whose products, prices or stock do not fit a template. You get the shop your customers see and the admin you run it from, on one set of records.',
    price: 3500,
    panel: {
      title: 'Before you ask',
      rows: [
        { label: 'Price', big: 'From $3,500', value: 'A fixed price in writing before work starts' },
        { label: 'Time', big: '4 to 6 weeks', value: 'For most stores' },
        { label: 'How you pay', big: '40%, 30%, 30%', value: 'To start, when you can try it, and when it goes live' },
        { label: 'After launch', big: '45 days', value: 'Support included' },
        { label: 'Fee per sale', big: 'None from us', value: 'Your payment provider charges its normal fee' },
      ],
    },
    includesTitle: 'What we can build into it',
    includes: [
      { icon: 'store', title: 'The store', text: 'Categories, search, sizes and colours with their own stock, saved items and a checkout that works without an account.' },
      { icon: 'domain', title: 'Several currencies', text: 'Customers choose their currency and see every price in it, with the payment methods that people use in their country.' },
      { icon: 'phone', title: 'The admin', text: 'Products, orders, discounts and staff access. The owner of BlackTribe works from an iPhone, so we design it for a phone first.' },
      { icon: 'card', title: 'Safe payments', text: 'Every price is worked out again on the server, and an order is confirmed once, even when the payment provider sends the same notice several times.' },
      { icon: 'parcel', title: 'Orders people can follow', text: 'Confirmation, tracking and delivery messages, sent from your own domain so that they arrive.' },
      { icon: 'search', title: 'Being found', text: 'Pages that search engines can read in full, with product details in the format Google asks for.' },
    ],
    note: {
      title: 'When you should stay on Shopify',
      paragraphs: [
        'If you have not sold online before, or you sell normal products at one price, use Shopify. It is faster to start and somebody else looks after it.',
        'Your own store makes sense when apps and extra payment fees cost more than a developer would, when prices follow rules, or when the shop, the stock and the back office must be one system.',
      ],
    },
    steps: [
      { title: 'You show us what you sell', text: 'The products, where they sell today, how you deliver and what annoys you about the present setup.' },
      { title: 'You get a fixed price', text: 'With a list of what is in the first version, and the monthly running cost.' },
      { title: 'You see it early', text: 'We start with one product page and the checkout, because that is where the money is made.' },
      { title: 'We move you safely', text: 'Products and customers come across, and old links point to the new pages, so you do not lose the visitors you have.' },
    ],
    proof: {
      text: 'HairByTimaBlaq sells to five countries in several currencies, with pickup at its store in The Gambia. BlackTribe Fashion has a store, a till for walk-in customers and its own magazine, all run by the owner. Cart & Keep sells in the UK on its own website and on eBay.',
      project: 'hairbytimablaq',
      linkText: 'See the HairByTimaBlaq store',
      more: ['blacktribe-fashion', 'cart-and-keep'],
    },
    faqs: [
      { q: 'How much does a custom ecommerce website cost?', a: 'Ours start from $3,500. The number of product options, currencies and links to other systems move the price. Larger stores start from $7,000.' },
      { q: 'Can you move my store from Shopify or WooCommerce?', a: 'Yes. Products, customers and order history can come across. Passwords cannot, so customers set a new one or sign in with a code sent by email.' },
      { q: 'Which payment providers can you connect?', a: 'We have worked with Stripe and Paystack. If you use another one, tell us and we check it before we give you a price.' },
      { q: 'Can I add products myself?', a: 'Yes. You add products, change prices, run discounts and handle orders without us.' },
      { q: 'Who looks after it once it is live?', a: 'We can, on a care plan, or your own developer can. The code and the accounts are yours either way.' },
    ],
    related: ['custom-client-portal', 'custom-booking-system'],
    message: 'Hello, I would like to talk about an online store.',
    cta: { title: 'What does your present store not let you do?', text: 'Send us the link and that one sentence. If the answer is to stay where you are, we will say so.' },
  },
  {
    slug: 'small-business-branding-package',
    icon: 'start',
    group: 'build',
    wide: true,
    name: 'Business launch package',
    footerLabel: 'Business launch package',
    card: 'Logo, brand guide, business cards, domain, email, Google profile and a one-page website. Everything a new business needs, from one studio at one price.',
    metaTitle: 'Small Business Branding Package With Website | The Brick Dev Studios',
    metaDescription:
      'A branding package for new businesses at $1,200: logo, brand guide, business cards, business email, Google profile and a one-page website.',
    title: 'Open your business looking like it has been here for years',
    intro:
      'A branding package for new small businesses. You have the idea, and we do the rest: the logo, the cards, the email address, the Google profile and a website that explains it all. One price, and everything matches.',
    price: 1200,
    fixedPrice: true,
    panel: {
      title: 'Before you ask',
      rows: [
        { label: 'Price', big: '$1,200', value: 'For everything on this page' },
        { label: 'Time', big: '2 to 3 weeks', value: 'From the day we have your details' },
        { label: 'How you pay', big: '40%, 30%, 30%', value: 'To start, when you can try it, and when it goes live' },
        { label: 'After launch', big: '30 days', value: 'Support included' },
      ],
    },
    includesTitle: 'What is in the package',
    includes: [
      { icon: 'logo', title: 'Your logo', text: 'Drawn for you, with versions for light and dark backgrounds, for print and for a small profile picture. You get the original files.' },
      { icon: 'book', title: 'A short brand guide', text: 'Your colours, your fonts and how to use the logo, on a few pages that a printer or a new member of staff can follow.' },
      { icon: 'cards', title: 'Things you hand to people', text: 'Business card, letterhead, invoice and social media designs, ready to print or post.' },
      { icon: 'domain', title: 'Your name online', text: 'A domain in your own name and email at your own address, protected so that strangers cannot send email as you.' },
      { icon: 'found', title: 'Your place on Google', text: 'A Google Business Profile with the right details and photos, if you meet customers in person. We prepare you for the verification video.' },
      { icon: 'website', title: 'A one-page website', text: 'What you do, what it costs or starts from, where you are, photos and one clear button. Quick to open on a phone.' },
    ],
    note: {
      title: 'What is not in it',
      paragraphs: [
        'The domain and the mailbox are paid directly to the companies that provide them, so the accounts belong to you. Printing is also separate. We tell you those costs before you start.',
        'If you need more pages, a store or a booking system, we can start here and add it later. Nothing has to be done twice.',
      ],
    },
    steps: [
      { title: 'We talk for 20 minutes', text: 'What you sell, who buys it, and which businesses you like the look of. The call is free.' },
      { title: 'You choose a direction', text: 'You see the logo and colours first. Two rounds of changes are included, and nothing else starts until you are happy.' },
      { title: 'We build the rest', text: 'Cards, email, profile and website, all from the design you approved. You open the website on your own phone before it goes live.' },
      { title: 'You open for business', text: 'We hand over the files, the accounts and the logins, and stay close for the first 30 days.' },
    ],
    proof: {
      text: 'For BlackTribe Fashion, a Lagos clothing brand, we wrote the brand guide, set the style for its product photos, designed a printed flyer and produced two issues of its own magazine. We also built its store and set up its Google profile, so the brand looks the same in every place that a customer meets it.',
      project: 'blacktribe-fashion',
      linkText: 'See the BlackTribe project',
    },
    faqs: [
      { q: 'I already have a logo. Can I still use the package?', a: 'Yes. We build the guide, the cards and the website around the logo you have. Tell us on the call and we adjust the price.' },
      { q: 'Do I own the logo?', a: 'Yes. When the final invoice is paid, the logo and the original files are yours, and you can use them anywhere.' },
      { q: 'Do you check if another business uses my name?', a: 'We check that the domain is free and look for obvious clashes. We are not trademark lawyers, so for full protection speak to one before you print.' },
      { q: 'My business is only online. What about the Google profile?', a: 'Google only accepts businesses that meet customers in person. If yours does not, we leave the profile out and use the time to add a second page to your website.' },
      { q: 'Can you print the cards for me?', a: 'We give you files that any printer can use. Printing near you is usually faster and cheaper than sending cards across the world.' },
    ],
    reads: [
      'do-you-need-a-website-if-you-have-social-media',
      'business-email-with-your-own-domain',
      'put-your-business-on-google-maps',
      'small-business-website-cost',
    ],
    related: ['domain-and-business-email', 'google-business-profile'],
    message: 'Hello, I am starting a business and would like to talk about the launch package.',
    cta: { title: 'What are you starting?', text: 'Tell us the name and what you sell. If you have no name yet, tell us that too.' },
  },
  {
    slug: 'domain-and-business-email',
    icon: 'domain',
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
        icon: 'domain',
        title: 'The domain',
        text: 'We help you choose a name that is free and easy to spell, and register it on an account that belongs to you. If you already have a domain, we work with that one.',
      },
      {
        icon: 'mail',
        title: 'The mailboxes',
        text: 'Google Workspace, Microsoft 365 or Zoho Mail. We explain the difference in plain words and set up the one that fits your team and budget.',
      },
      {
        icon: 'list',
        title: 'The records behind it',
        text: 'MX, SPF, DKIM and DMARC, so your email arrives and other mail servers can check that it is really from you.',
      },
      {
        icon: 'phone',
        title: 'Your phone and computer',
        text: 'We connect the mailbox to the apps you already use and send test emails both ways before we call it finished.',
      },
      {
        icon: 'move',
        title: 'Your old email',
        text: 'If you are moving from another provider and it allows the export, we copy your old messages across before the switch.',
      },
      {
        icon: 'agreed',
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
    icon: 'found',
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
        icon: 'found',
        title: 'Create or claim the profile',
        text: 'If Google already has a listing for you, or an old one made by somebody else, we go through the claim process instead of making a duplicate.',
      },
      {
        icon: 'form',
        title: 'Get the details right',
        text: 'Name, category, address or service area, hours, phone, website and services, written the way Google asks for them.',
      },
      {
        icon: 'photo',
        title: 'Prepare the photos',
        text: 'Your shopfront, your work and your team, sized for Google. You send phone photos and we choose and prepare them.',
      },
      {
        icon: 'video',
        title: 'Prepare you for verification',
        text: 'Google often asks for a video, recorded on a phone at the business. We give you a shot list first, so you record it once and well.',
      },
      {
        icon: 'website',
        title: 'Match your website',
        text: 'The same name, address and phone number on your site and in its structured data, so Google sees one business and not two.',
      },
      {
        icon: 'star',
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
    icon: 'lock',
    name: 'Email security: SPF, DKIM and DMARC',
    footerLabel: 'Email security',
    card: 'SPF, DKIM and DMARC set up properly, so strangers cannot send email in your name.',
    metaTitle: 'SPF, DKIM and DMARC Setup | The Brick Dev Studios',
    metaDescription:
      'We set up SPF, DKIM and DMARC so nobody can send email that looks like it came from you, then move the policy from monitoring to blocking without losing real mail.',
    title: 'Stop strangers from sending email in your name',
    intro:
      'Without three small records on your domain, anyone can send an email that looks like it came from you: a false invoice, a donation request, a message from the director. We set the records up, watch the reports and turn on the blocking.',
    price: 149,
    priceNote: 'From $149 for one domain. You get the exact price before any work starts.',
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
        icon: 'list',
        title: 'SPF: who may send',
        text: 'A list of the services allowed to send email for your domain. We find every one you use, including the newsletter tool and the website forms, and remove the ones you left years ago.',
      },
      {
        icon: 'certificate',
        title: 'DKIM: the signature',
        text: 'Each email is signed, so the receiver can tell that it was not changed on the way. We turn it on for every service that sends for you.',
      },
      {
        icon: 'shield',
        title: 'DMARC: the instruction',
        text: 'It tells other mail servers what to do with email that fails the checks: nothing, spam folder or refuse. It also sends you reports.',
      },
      {
        icon: 'chart',
        title: 'Reading the reports',
        text: 'The reports arrive as raw data files. We read them, separate your real senders from the false ones and fix what is still failing.',
      },
      {
        icon: 'lock',
        title: 'Moving to blocking',
        text: 'We go from p=none to quarantine and then to reject, one step at a time, once the reports show your real email passes.',
      },
      {
        icon: 'agreed',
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
        q: 'How much does it cost?',
        a: 'From $149 for one domain. More domains, or many services that send email for you, move the price up. We read your public records first and send a fixed price, and that costs nothing.',
      },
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
        icon: 'lock',
        title: 'Files that hold secrets',
        text: 'Configuration and environment files, where passwords and API keys are often kept.',
      },
      {
        icon: 'move',
        title: 'Backups and old copies',
        text: 'Zip files, database exports and the old version of the site that nobody deleted.',
      },
      {
        icon: 'running',
        title: 'Open folders',
        text: 'Folders that list everything inside them, including uploads that customers believed were private.',
      },
      {
        icon: 'search',
        title: 'Forgotten pages',
        text: 'Test pages, unused admin logins and installers left behind after a launch.',
      },
      {
        icon: 'list',
        title: 'Logs and error pages',
        text: 'Pages that tell a stranger which software you run and where it is weak.',
      },
      {
        icon: 'shield',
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

export const buildServices = services.filter((service) => service.group === 'build');
export const setupServices = services.filter((service) => service.group !== 'build');

export const serviceBySlug = Object.fromEntries(services.map((service) => [service.slug, service]));

export const servicePath = (slug) => `/services/${slug}`;

export default services;
