/**
 * LYMIRA — global site settings.
 * -----------------------------------------------------------------------------
 * Edit this file to change brand details, navigation, contact information,
 * the announcement bar, social links and checkout configuration.
 * No other file needs to be touched for these changes.
 */

module.exports = {
  /* ---------------------------------------------------------------- brand */
  brand: {
    name: 'LYMIRA', // Always spelled LYMIRA.
    legalName: 'Lymira FZ LLC',
    tagline: 'Find Your More.',
    shortPitch:
      'A UAE-based lifestyle, digital products and wellness brand for people who want more from ordinary days.',
    founded: '2025',
    location: 'United Arab Emirates',
  },

  /* ------------------------------------------------------------- contact */
  contact: {
    email: 'hello@lymiracollective.com',
    responseTime: 'We reply to every message within 1–2 business days.',
    hours: 'Sunday – Thursday, 9:00 – 18:00 (GST / UTC+4)',
    region: 'United Arab Emirates',
  },

  /* ----------------------------------------------------------- publishing */
  site: {
    domain: 'lymiracollective.com',
    url: 'https://lymiracollective.com', // canonical URLs, OG tags, sitemap.xml
    locale: 'en',
    defaultOgImage: '/assets/images/og-default.svg',
    themeColor: '#0F3D33',
  },

  /* ------------------------------------------------------------- currency */
  currency: {
    code: 'AED',
    symbol: 'AED',
    note: 'Prices in UAE Dirham (AED). Taxes calculated at checkout where applicable.',
  },

  /* ----------------------------------------------------- announcement bar */
  announcement: {
    enabled: true,
    // Rotates through these one at a time. Add or remove freely.
    messages: [
      'LYMIRA is opening its first collection — join the list for early access.',
      'Instant digital downloads, delivered the moment your order is confirmed.',
      'Free worldwide delivery on every digital product.',
    ],
    link: { label: 'Join the list', href: '/#newsletter' },
  },

  /* ----------------------------------------------------------- navigation */
  nav: {
    primary: [
      { label: 'Shop', href: '/shop/' },
      { label: 'Find Your More', href: '/find-your-more/' },
      { label: 'Her Soul Remembered', href: '/journal/' },
      { label: 'About', href: '/about/' },
      { label: 'Contact', href: '/contact/' },
    ],
    footer: [
      {
        heading: 'Shop',
        links: [
          { label: 'All products', href: '/shop/' },
          { label: 'Digital Invitations', href: '/shop/?collection=digital-invitations' },
          { label: 'Wellness & Self-Care', href: '/shop/?collection=wellness-self-care' },
          { label: 'Journals & Planners', href: '/shop/?collection=journals-planners' },
          { label: 'Life & Relationship Resources', href: '/shop/?collection=life-relationships' },
          { label: 'Teaching & Activity Resources', href: '/shop/?collection=teaching-activity' },
        ],
      },
      {
        heading: 'LYMIRA',
        links: [
          { label: 'About LYMIRA', href: '/about/' },
          { label: 'Find Your More', href: '/find-your-more/' },
          { label: 'Her Soul Remembered', href: '/journal/' },
          { label: 'Contact', href: '/contact/' },
          { label: 'FAQ', href: '/faq/' },
        ],
      },
      {
        heading: 'Policies',
        links: [
          { label: 'Refund & Digital Products Policy', href: '/refund-policy/' },
          { label: 'Privacy Policy', href: '/privacy/' },
          { label: 'Terms of Service', href: '/terms/' },
          { label: 'Your cart', href: '/cart/' },
        ],
      },
    ],
  },

  /* --------------------------------------------------------------- social */
  social: [
    { label: 'Instagram', href: 'https://instagram.com/lymiracollective', icon: 'instagram' },
    { label: 'Pinterest', href: 'https://pinterest.com/lymiracollective', icon: 'pinterest' },
    { label: 'TikTok', href: 'https://tiktok.com/@lymiracollective', icon: 'tiktok' },
    { label: 'Email', href: 'mailto:hello@lymiracollective.com', icon: 'mail' },
  ],

  /* ------------------------------------------------------------ newsletter */
  newsletter: {
    heading: 'Find Your More, in your inbox',
    body:
      'One considered letter each month: new releases, quiet ideas worth keeping and first access to everything we make. No noise, unsubscribe any time.',
    cta: 'Join the list',
    // Paste a form endpoint (Mailchimp, ConvertKit, Formspree, Beehiiv) to go live.
    // While this is empty the form validates, then invites people to email us directly.
    endpoint: '',
    successMessage: 'You are on the list. Look for a welcome note in your inbox shortly.',
  },

  /* --------------------------------------------------------- contact form */
  contactForm: {
    // Paste a form endpoint (Formspree, Basin, Netlify Forms) to go live.
    // While empty, the form validates and hands the message to the visitor's
    // email client addressed to hello@lymiracollective.com — never a silent failure.
    endpoint: '',
    subjects: [
      'A question about a product',
      'Order or download help',
      'Custom or bulk request',
      'Collaboration or wholesale',
      'Press',
      'Something else',
    ],
    successMessage:
      'Thank you — your message is with us. You will hear back within 1–2 business days.',
  },

  /* ------------------------------------------------------------- checkout */
  checkout: {
    // Turn this on once a payment provider is connected (see assets/js/checkout.js).
    enabled: false,
    provider: null, // 'stripe' | 'paypal' | 'tabby' | 'network' | null
    pendingHeading: 'Checkout opens with our first collection',
    pendingBody:
      'Card payments are being finalised with our UAE payment provider. Send your basket to us and we will reserve it, confirm the total and share a secure payment link the moment checkout is live.',
    reserveNote:
      'Nothing is charged today. Reserving costs nothing and holds launch pricing for you.',
  },

  /* ------------------------------------------------------------------ seo */
  seo: {
    titleTemplate: '%s | LYMIRA',
    defaultDescription:
      'LYMIRA is a UAE lifestyle, digital products and wellness brand. Thoughtful digital invitations, journals, wellness resources and life tools made to help you find your more.',
    keywords:
      'LYMIRA, Find Your More, digital invitations, wellness resources, journals, planners, UAE lifestyle brand, digital downloads',
  },

  /* --------------------------------------------------------------- legal */
  legal: {
    entity: 'Lymira FZ LLC',
    jurisdiction: 'United Arab Emirates',
    governingLaw: 'the laws of the United Arab Emirates',
    lastUpdated: '19 August 2026',
  },
};
