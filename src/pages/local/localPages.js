// Content for the Dambulla location pages (/software-company-dambulla,
// /pos-system-dambulla, /wedding-cards-dambulla).
// Titles and meta descriptions live in src/seo/routeMeta.js like every other page.
// Keep facts here in line with the rest of the site: no prices, client names or
// ratings that the site does not already state.

export const SERVICE_AREAS = [
  'Dambulla',
  'Sigiriya',
  'Galewela',
  'Habarana',
  'Matale',
  'Kandy',
  'Kurunegala',
  'All of Sri Lanka',
];

export const localPages = {
  '/software-company-dambulla': {
    tone: 'blue',
    badge: 'Software company in Dambulla',
    heading: 'A software company in Dambulla for',
    headingHighlight: 'websites, POS and business systems.',
    intro:
      'Swag Solutions is a software company based in Dambulla, Sri Lanka. We build business websites, custom software, the GPoS POS system, Zenta accounting and payroll software, and digital wedding invitations for shops and businesses in Dambulla, Matale, Sigiriya and across Sri Lanka.',
    whatsappText: 'Hi, I am looking for a software company in Dambulla. I want to know more about Swag Solutions.',
    offersTitle: 'What we build for businesses in Dambulla',
    offers: [
      {
        icon: 'globe',
        title: 'Business websites',
        desc: 'Fast, responsive websites and web apps built around how your business works, ready for Google search.',
      },
      {
        icon: 'code',
        title: 'Custom software',
        desc: 'Business systems, dashboards and automations that reduce manual work and paperwork.',
      },
      {
        icon: 'store',
        title: 'GPoS POS system',
        desc: 'Web-based POS with billing, GRN, stock and profit reports for retail shops.',
        to: '/pos-system-dambulla',
      },
      {
        icon: 'calculator',
        title: 'Zenta Accounts',
        desc: 'Windows accounting and EPF/ETF payroll software for shops, with a 14-day free trial.',
        to: '/zenta',
      },
      {
        icon: 'heart',
        title: 'Digital wedding cards',
        desc: 'Sinhala wedding invitation webpages with countdown, venue map and personal guest links.',
        to: '/wedding-cards-dambulla',
      },
      {
        icon: 'headset',
        title: 'IT support',
        desc: 'Setup, training and maintenance for everyday business technology.',
      },
    ],
    pointsTitle: 'Why work with a local software company',
    points: [
      'Built around Sri Lankan business workflows',
      'Clear communication through WhatsApp, calls and email',
      'Simple screens that staff can learn quickly',
      'Setup, training and improvements continue after launch',
    ],
    stepsTitle: 'How a project works',
    steps: [
      'Tell us about your business and what you need',
      'We plan the system or website around your workflow',
      'We build it and add your details',
      'We set it up and train your team',
      'Support and improvements after launch',
    ],
    faqs: [
      {
        q: 'Where is Swag Solutions based?',
        a: 'Swag Solutions is based in Dambulla, Central Province, Sri Lanka. We work with businesses in Dambulla, Sigiriya, Galewela, Habarana, Matale, Kandy, Kurunegala and across Sri Lanka.',
      },
      {
        q: 'What software does Swag Solutions build?',
        a: 'We build business websites, web apps, custom business software, the GPoS web-based POS system, Zenta accounting and payroll software, and digital wedding invitation webpages. We also offer free browser tools such as a leasing calculator and cheque writer.',
      },
      {
        q: 'Do you give support after the system goes live?',
        a: 'Yes. Setup, training and improvements can continue after launch, so the system can grow with your business.',
      },
      {
        q: 'How can I get a price for my project?',
        a: 'Send your idea by WhatsApp, phone or email. The price depends on what you need, so we talk about your workflow first and then give you the details.',
      },
    ],
    related: ['/pos-system-dambulla', '/wedding-cards-dambulla'],
  },

  '/pos-system-dambulla': {
    tone: 'emerald',
    badge: 'POS system in Dambulla',
    heading: 'A POS system for shops in',
    headingHighlight: 'Dambulla and nearby towns.',
    intro:
      'GPoS is a web-based POS, billing and stock system made by Swag Solutions in Dambulla. It is set up for retail shops, grocery stores, pharmacies, hardware stores and mini marts in Dambulla, Matale, Sigiriya, Galewela and across Sri Lanka.',
    whatsappText: 'Hi, I am looking for a POS system for my shop in Dambulla. I want to know more about GPoS.',
    showBrochure: true,
    offersTitle: 'What GPoS does for your shop',
    offers: [
      {
        icon: 'receipt',
        title: 'Sales and billing',
        desc: 'Fast item search, discounts, payment tracking, returns and printable receipts.',
      },
      {
        icon: 'boxes',
        title: 'Stock and GRN',
        desc: 'Item records, stock updates, GRN entries and stock movement.',
      },
      {
        icon: 'chart',
        title: 'Profit reports',
        desc: 'Daily sales, cash and credit sales, revenue, cost, gross profit and item performance.',
      },
      {
        icon: 'users',
        title: 'Credit customers',
        desc: 'Credit sale handling with customer names and bill references.',
      },
      {
        icon: 'shield',
        title: 'Easy for staff',
        desc: 'Simple screens that cashiers can learn quickly, without a complicated workflow.',
      },
      {
        icon: 'store',
        title: 'Made for your shop',
        desc: 'Can be adjusted for groceries, pharmacies, hardware shops, mini marts and retail stores.',
      },
    ],
    pointsTitle: 'Shops that use a POS like GPoS',
    points: ['Retail shops', 'Grocery stores', 'Pharmacies', 'Hardware stores', 'Mini marts', 'Small businesses'],
    stepsTitle: 'How we set up GPoS',
    steps: [
      'Discuss your business workflow',
      'Customize the GPoS setup',
      'Add your products and settings',
      'Train your team',
      'Go live with support',
    ],
    extrasTitle: 'More options',
    extras: [
      {
        icon: 'calculator',
        title: 'Need accounts and payroll too?',
        desc: 'Zenta Accounts handles cash, bank, cheques, suppliers, customers and EPF/ETF payroll on Windows.',
        to: '/zenta',
        cta: 'See Zenta Accounts',
      },
      {
        icon: 'table',
        title: 'Want to try first?',
        desc: 'Our free Excel POS tool runs in your browser. GPoS is the full version for real shops.',
        to: '/tools/excel-pos',
        cta: 'Try the free POS tool',
      },
      {
        icon: 'utensils',
        title: 'Running a restaurant?',
        desc: 'Resto is a free restaurant POS with table billing, menu management and sales reports.',
        to: '/tools/resto',
        cta: 'Open Resto',
      },
    ],
    faqs: [
      {
        q: 'Which POS system is made in Dambulla?',
        a: 'GPoS is a web-based POS system built by Swag Solutions, a software company in Dambulla, Sri Lanka. It handles billing, GRN, stock and profit reports for shops in Dambulla, Matale, Sigiriya, Galewela and across Sri Lanka.',
      },
      {
        q: 'What kind of shops can use GPoS?',
        a: 'GPoS is made for retail shops, grocery stores, pharmacies, hardware stores, mini marts and other small businesses. It can be adjusted to how your shop works.',
      },
      {
        q: 'Can I see a demo of GPoS?',
        a: 'Yes. Contact Swag Solutions by WhatsApp, phone or email for pricing, setup, customization and demo details.',
      },
      {
        q: 'Is there a free POS I can try?',
        a: 'Yes. The free Excel POS tool on our website runs in your browser and lets you try a simple billing and stock workflow. GPoS is the complete version for real shops, with setup, support, inventory and reports.',
      },
    ],
    related: ['/software-company-dambulla', '/wedding-cards-dambulla'],
  },

  '/wedding-cards-dambulla': {
    tone: 'blue',
    badge: 'Wedding cards in Dambulla',
    heading: 'Digital wedding cards from',
    headingHighlight: 'Dambulla, made for Sri Lankan weddings.',
    intro:
      'Swag Solutions in Dambulla makes digital wedding invitation webpages. Share one link on WhatsApp, and each guest sees a beautiful Sinhala invitation with a live countdown, the venue map, your wedding details and even a Magul Parakkuwa game to play.',
    whatsappText: 'Hi, I want to request a custom wedding invitation webpage.',
    offersTitle: 'What is inside your digital wedding card',
    offers: [
      {
        icon: 'type',
        title: 'Sinhala design',
        desc: 'Traditional Sinhala calligraphy and Sri Lankan wedding styling.',
      },
      {
        icon: 'users',
        title: 'Personal guest links',
        desc: 'Each guest can get a link that shows their own name on the invitation.',
      },
      {
        icon: 'clock',
        title: 'Live countdown',
        desc: 'A countdown to the big day that updates on its own.',
      },
      {
        icon: 'map',
        title: 'Venue map',
        desc: 'Guests open the venue location on the map in one tap.',
      },
      {
        icon: 'gamepad',
        title: 'Magul Parakkuwa game',
        desc: 'A playable wooden puzzle game that guests enjoy while they wait.',
      },
      {
        icon: 'film',
        title: 'Couple video animation',
        desc: 'A short couple video animation that makes the invitation feel alive.',
      },
    ],
    pointsTitle: 'Why couples choose a digital card',
    points: [
      'One link to share on WhatsApp, Facebook or email',
      'Guests always have the date, time and venue on their phone',
      'Templates with RSVP, slideshow and love story options',
      'Made to your details and your style',
    ],
    stepsTitle: 'How to get your wedding card',
    steps: [
      'Look at the sample designs',
      'Send your names, date, time and venue on WhatsApp',
      'We make your invitation webpage',
      'Check your invitation',
      'Share your link with guests',
    ],
    extrasTitle: 'See sample designs',
    extras: [
      {
        icon: 'heart',
        title: 'Sinhala wedding invitation',
        desc: 'The main Sinhala design with the Magul Parakkuwa game and couple animation.',
        to: '/wedding',
        cta: 'Open sample',
      },
      {
        icon: 'heart',
        title: 'Classic design',
        desc: 'A botanical design with guest names, venue map, countdown and RSVP.',
        to: '/wedding/classic',
        cta: 'Open sample',
      },
      {
        icon: 'heart',
        title: 'Navy and gold design',
        desc: 'A luxury design with slideshow, love story timeline, RSVP and background music.',
        to: '/wedding/navy',
        cta: 'Open sample',
      },
    ],
    faqs: [
      {
        q: 'What is a digital wedding card?',
        a: 'A digital wedding card is an invitation webpage. You share one link with guests on WhatsApp or social media, and they see the wedding date, time, venue map and a live countdown on their phone.',
      },
      {
        q: 'Can the invitation show each guest’s name?',
        a: 'Yes. The invitation supports personal guest links, so each guest can see their own name on the card.',
      },
      {
        q: 'Can I see a sample before I order?',
        a: 'Yes. You can open the sample designs on this website: the Sinhala wedding invitation, the Classic design and the Navy and Gold design.',
      },
      {
        q: 'How do I order a wedding card from Swag Solutions?',
        a: 'Send your names, wedding date, time and venue to Swag Solutions in Dambulla by WhatsApp, phone or email, and we will make your invitation webpage.',
      },
    ],
    related: ['/software-company-dambulla', '/pos-system-dambulla'],
  },
};

export const localPageLinks = [
  { to: '/software-company-dambulla', label: 'Software company in Dambulla' },
  { to: '/pos-system-dambulla', label: 'POS system in Dambulla' },
  { to: '/wedding-cards-dambulla', label: 'Wedding cards in Dambulla' },
];
