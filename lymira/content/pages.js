/**
 * LYMIRA — editorial and legal page copy.
 * -----------------------------------------------------------------------------
 * Everything on the About, Find Your More and policy pages lives here, so the
 * words can be changed without touching a template.
 *
 * BLOCK TYPES (inside `blocks` / `body`)
 *   { t: 'p',    text }              paragraph (simple HTML links allowed)
 *   { t: 'list', items: [...] }      bulleted list
 *   { t: 'h3',   text }              sub-heading
 *
 * NOTE ON THE LEGAL PAGES
 *   These are professionally structured starting documents written for a UAE
 *   free-zone company selling digital products internationally. Have them
 *   reviewed by a qualified lawyer in your jurisdiction before launch.
 */

module.exports = {
  /* ================================================================= ABOUT */
  about: {
    title: 'About LYMIRA',
    metaTitle: 'About LYMIRA',
    metaDescription:
      'LYMIRA is a UAE lifestyle, digital products and wellness brand built on one idea: solve a real human problem, beautifully. Meet the brand behind Find Your More.',
    kicker: 'Our story',
    heading: 'We started with a problem, not a mood board.',
    lede:
      'LYMIRA is a lifestyle, digital products and wellness brand registered in the United Arab Emirates and built for an international audience. Everything we make begins the same way: someone we know had a real problem, and the thing that would have solved it did not exist, or existed badly.',
    heroImage: {
      src: '/assets/images/about/about-hero.svg',
      alt: 'A calm workspace in warm ivory light with paper, a pen and a single olive branch',
    },
    sections: [
      {
        h: 'How LYMIRA began',
        blocks: [
          { t: 'p', text: 'It began with an invitation. A friend needed one for a small wedding, in a hurry, and spent an entire evening between templates that were either expensive and rigid or free and slightly embarrassing. What she wanted was simple: something beautiful, something she could edit herself at eleven at night, and something that arrived immediately.' },
          { t: 'p', text: 'That evening turned into a question we have not stopped asking. Where else does ordinary life hand people a small, solvable problem — and hand them a bad answer? A week that needs resetting. A conversation two people keep circling. A classroom that needs a resource that prints properly in black and white.' },
          { t: 'p', text: 'LYMIRA exists to answer those questions with objects and tools that feel considered, cost a fair price, and work the first time.' },
        ],
      },
      {
        h: 'What we make',
        blocks: [
          { t: 'p', text: 'Today, digital products: invitations, journals, planners, wellness and reflection resources, life and relationship tools, and activity packs for educators and parents. They arrive as files — instantly, anywhere in the world, with no shipping and no waiting.' },
          { t: 'p', text: 'Next, physical things. A small, curated line of wellness objects is in sampling now. We will not sell one until we are happy holding it.' },
          { t: 'p', text: 'Alongside both, we publish <a href="/journal/">Her Soul Remembered</a> — an editorial journal about healing, identity, growth and lived experience. It is where the thinking behind the products happens in public.' },
        ],
      },
      {
        h: 'What we believe',
        blocks: [
          { t: 'list', items: [
            'A useful thing that is also beautiful is worth more than a beautiful thing that is not useful.',
            'Price should be honest. We would rather sell more copies at a fair price than fewer at a flattering one.',
            'Wellness is practical. It is a week that works, not a mood.',
            'Nobody should have to be spiritual, or female, or already sorted, to be welcome here.',
            'We do not make medical or therapeutic claims, and we say so plainly wherever it matters.',
          ] },
        ],
      },
      {
        h: 'Who it is for',
        blocks: [
          { t: 'p', text: 'LYMIRA is built for adults — women and men — who are quietly ambitious about ordinary life. Hosts, parents, teachers, people rebuilding, people beginning, people who already have a full life and want to feel more of it.' },
          { t: 'p', text: 'We are a young brand and we are honest about it. Several products on this site are marked as examples of our direction or as coming soon, because we would rather show you where we are going than pretend to be further along than we are.' },
        ],
      },
      {
        h: 'The company',
        blocks: [
          { t: 'p', text: 'LYMIRA is owned and operated by Lymira FZ LLC, registered in the United Arab Emirates. We trade internationally, we price in UAE Dirham, and we answer our own email.' },
          { t: 'p', text: 'For anything at all: <a href="mailto:hello@lymiracollective.com">hello@lymiracollective.com</a>.' },
        ],
      },
    ],
    values: [
      { title: 'Useful first', body: 'Every product starts from a problem somebody actually had this month.' },
      { title: 'Made to last', body: 'Undated, re-printable, re-usable. Buy once, use for years.' },
      { title: 'Fairly priced', body: 'Accessible pricing on purpose. Considered does not have to mean expensive.' },
      { title: 'Plainly honest', body: 'Examples marked as examples. Coming soon means not ready yet.' },
    ],
  },

  /* ====================================================== FIND YOUR MORE */
  findYourMore: {
    title: 'Find Your More',
    metaTitle: 'Find Your More — the LYMIRA wellness philosophy',
    metaDescription:
      'Find Your More is LYMIRA’s approach to everyday wellness: practical, unhurried and honest. More presence, more truth, more of the life you already have.',
    kicker: 'Our philosophy',
    heading: 'Find Your More.',
    lede:
      'Not more noise, more hours or more things. More of what is already yours and somehow keeps passing you by.',
    heroImage: {
      src: '/assets/images/find-your-more/hero.svg',
      alt: 'Morning light falling across a quiet room with an open door',
    },
    intro: [
      'Most wellness asks you to become someone else on a schedule. Find Your More asks something smaller and considerably harder: what would make this week feel like yours?',
      'It is a question rather than a programme. Some people answer it with rest. Some answer it with ambition they have been sitting on for years. Both are correct, and the difference is the entire point.',
    ],
    pillars: [
      {
        number: '01',
        title: 'Notice',
        body: 'Before anything changes, something has to be seen. One honest inventory of where your week actually goes is worth more than a year of intentions.',
        practice: 'Try this: write down the three things that took the most of you this week. Not the longest — the heaviest.',
      },
      {
        number: '02',
        title: 'Clear',
        body: 'Most people do not need to add a practice. They need to remove a drain. Subtraction is the fastest form of progress and the least discussed.',
        practice: 'Try this: find one recurring commitment you would not agree to if asked today. Decide when it ends.',
      },
      {
        number: '03',
        title: 'Anchor',
        body: 'A life is held by a few small fixed points, not by a perfect system. Two or three anchors, kept badly, beat twenty kept for a fortnight.',
        practice: 'Try this: choose one fifteen-minute anchor for the start of the day and keep it for two weeks.',
      },
      {
        number: '04',
        title: 'Deepen',
        body: 'Once there is room, go further into what is already there — the relationship, the work, the ordinary Tuesday. Depth is where more actually lives.',
        practice: 'Try this: have one conversation this month that you would normally postpone.',
      },
    ],
    beliefs: {
      heading: 'What Find Your More is — and is not',
      is: [
        'A practical approach to everyday wellbeing',
        'Reflective tools you can finish in ten minutes',
        'Written for women and men, at any starting point',
        'Honest about what a workbook can and cannot do',
      ],
      isNot: [
        'Therapy, diagnosis, treatment or medical advice',
        'A cleanse, a challenge or a streak to maintain',
        'A promise that any product will fix a hard season',
        'A spiritual practice you are asked to adopt',
      ],
    },
    disclaimer:
      'LYMIRA resources support reflection and everyday routine. They are not medical, psychological or therapeutic services, they do not diagnose or treat any condition, and they are not a substitute for advice from a qualified professional. If you are struggling, please reach out to a doctor, therapist or local support service.',
    closing: {
      heading: 'Start where you are',
      body: 'You do not need a free month or a different personality to begin. You need one ordinary afternoon and one small thing done differently in it.',
    },
  },

  /* ================================================================ JOURNAL */
  journal: {
    title: 'Her Soul Remembered',
    metaTitle: 'Her Soul Remembered — the LYMIRA journal',
    metaDescription:
      'Her Soul Remembered is LYMIRA’s editorial journal on healing, identity, growth and lived experience. Honest writing, no advice you did not ask for.',
    kicker: 'The LYMIRA journal',
    heading: 'Her Soul Remembered',
    lede:
      'An editorial journal about healing, identity, growth and the parts of a life that do not fit neatly into a caption. Written slowly, published when it is true.',
    intro:
      'Her Soul Remembered began as notes that were never meant to be read. It is now the room where the thinking behind LYMIRA happens in public — reflective, specific, occasionally uncomfortable, and never a diagnosis.',
    heroImage: {
      src: '/assets/images/journal/journal-hero.svg',
      alt: 'A folded linen cloth and an open notebook on a dark emerald surface',
    },
    disclaimer:
      'Her Soul Remembered is reflective writing. It is not medical, psychological or therapeutic advice, and it is not a substitute for professional support.',
  },

  /* ================================================================= LEGAL */
  privacy: {
    title: 'Privacy Policy',
    metaTitle: 'Privacy Policy',
    metaDescription:
      'How LYMIRA (Lymira FZ LLC) collects, uses, stores and protects your personal information, and the rights you have over it.',
    intro:
      'This policy explains what we collect, why we collect it, how long we keep it and what you can ask us to do with it. It applies to lymiracollective.com and to any order you place with us. We have tried to write it in plain language.',
    sections: [
      {
        h: 'Who we are',
        blocks: [
          { t: 'p', text: 'LYMIRA is a brand owned and operated by Lymira FZ LLC, a company registered in the United Arab Emirates. In this policy, "we", "us" and "LYMIRA" mean Lymira FZ LLC. We are the controller of the personal data described here.' },
          { t: 'p', text: 'For any privacy question or request, write to <a href="mailto:hello@lymiracollective.com">hello@lymiracollective.com</a>.' },
        ],
      },
      {
        h: 'What we collect',
        blocks: [
          { t: 'h3', text: 'Information you give us' },
          { t: 'list', items: [
            'Your name and email address when you place an order, subscribe to our newsletter or contact us.',
            'The content of any message you send us.',
            'Billing details required to complete a purchase. Card numbers are entered on our payment provider’s systems — LYMIRA never receives or stores them.',
          ] },
          { t: 'h3', text: 'Information collected automatically' },
          { t: 'list', items: [
            'Basic technical data such as browser type, device type, approximate region and referring page.',
            'Aggregated, non-identifying analytics about which pages are visited, used to improve the site.',
            'Data stored locally in your own browser — for example the contents of your cart — which stays on your device and is not sent to us until you choose to submit it.',
          ] },
        ],
      },
      {
        h: 'Why we use it',
        blocks: [
          { t: 'list', items: [
            'To deliver the products you buy, including sending your download links.',
            'To provide customer support and answer your messages.',
            'To send our newsletter, where you have asked for it.',
            'To keep the site secure, prevent fraud and fix faults.',
            'To meet our legal, tax and accounting obligations.',
          ] },
          { t: 'p', text: 'We rely on performance of a contract (delivering your order), your consent (marketing email), our legitimate interests (security, improving the site) and legal obligation (record keeping) as our grounds for processing.' },
        ],
      },
      {
        h: 'Marketing email',
        blocks: [
          { t: 'p', text: 'We only send marketing email to people who asked for it. Every email includes a one-click unsubscribe link, and unsubscribing takes effect immediately. We do not sell, rent or trade your email address to anyone, ever.' },
        ],
      },
      {
        h: 'Who we share it with',
        blocks: [
          { t: 'p', text: 'We share the minimum necessary with service providers who help us run the business: our payment provider, our email and newsletter provider, our file delivery and hosting providers, and our accountants. Each is bound to use the data only to provide their service to us.' },
          { t: 'p', text: 'We may also disclose information where we are legally required to do so. We do not sell your personal data.' },
        ],
      },
      {
        h: 'International transfers',
        blocks: [
          { t: 'p', text: 'We are based in the United Arab Emirates and some of our providers operate elsewhere, which means your data may be processed outside your country. Where that happens we use providers who offer appropriate contractual and technical safeguards.' },
        ],
      },
      {
        h: 'How long we keep it',
        blocks: [
          { t: 'list', items: [
            'Order records: for as long as required by UAE tax and accounting law.',
            'Newsletter subscriptions: until you unsubscribe, plus a short suppression record so we do not email you again by mistake.',
            'Support messages: up to 24 months after the conversation ends.',
            'Analytics: in aggregated form only.',
          ] },
        ],
      },
      {
        h: 'Cookies and local storage',
        blocks: [
          { t: 'p', text: 'This site uses the smallest set of cookies and local storage we can manage. Your cart is kept in your browser’s local storage so it survives a refresh; it is not a tracking cookie and it never leaves your device on its own. If we add analytics or advertising cookies in future, we will ask for your consent first and update this page.' },
          { t: 'p', text: 'You can clear local storage at any time in your browser settings. Doing so empties your cart.' },
        ],
      },
      {
        h: 'Your rights',
        blocks: [
          { t: 'p', text: 'Subject to applicable law, you can ask us to: give you a copy of the data we hold about you; correct anything inaccurate; delete your data; restrict or object to how we use it; or send it to another provider. You can also withdraw consent to marketing at any time.' },
          { t: 'p', text: 'Write to <a href="mailto:hello@lymiracollective.com">hello@lymiracollective.com</a> and we will respond within 30 days. We may need to verify your identity first.' },
        ],
      },
      {
        h: 'Security',
        blocks: [
          { t: 'p', text: 'The site is served over HTTPS, payments are handled entirely by a regulated payment provider, and access to customer data inside our business is limited to the people who need it. No system is perfect; if a breach ever affects you, we will tell you promptly and plainly.' },
        ],
      },
      {
        h: 'Children',
        blocks: [
          { t: 'p', text: 'Our products are sold to adults. Some resources are designed for children to use, but the purchase, the account and the data are the adult’s. We do not knowingly collect personal data from children.' },
        ],
      },
      {
        h: 'Changes to this policy',
        blocks: [
          { t: 'p', text: 'If we change this policy we will update the date at the top of the page, and for significant changes we will say so by email or a notice on the site.' },
        ],
      },
    ],
  },

  terms: {
    title: 'Terms of Service',
    metaTitle: 'Terms of Service',
    metaDescription:
      'The terms on which LYMIRA (Lymira FZ LLC) sells digital and physical products through lymiracollective.com, including licence, payment and liability.',
    intro:
      'These terms govern your use of lymiracollective.com and any purchase you make from us. By using the site or placing an order you agree to them. Please read the licence section carefully — it explains what you may and may not do with the files you buy.',
    sections: [
      {
        h: 'The company',
        blocks: [
          { t: 'p', text: 'lymiracollective.com is operated by Lymira FZ LLC, registered in the United Arab Emirates. "LYMIRA", "we" and "us" mean Lymira FZ LLC. "You" means the person using the site or placing an order.' },
        ],
      },
      {
        h: 'Using this site',
        blocks: [
          { t: 'p', text: 'You may browse, read and share links to this site freely. You may not copy our text, designs, photography or product files for republication or resale, attempt to gain unauthorised access to any part of the site or its systems, or use the site in a way that damages it or interferes with anyone else’s use of it.' },
        ],
      },
      {
        h: 'Products and descriptions',
        blocks: [
          { t: 'p', text: 'We describe every product as accurately as we can and state clearly whether it is a digital file or a physical item. Screen colours vary between devices, and small differences between an image and a printed result are normal.' },
          { t: 'p', text: 'Some products on this site are marked as examples of our direction or as coming soon. Those are not available for purchase and are shown so you can see where the brand is going.' },
        ],
      },
      {
        h: 'Orders and payment',
        blocks: [
          { t: 'p', text: 'Prices are shown in UAE Dirham (AED) and include any tax we are required to charge, unless stated otherwise at checkout. Your bank may apply its own conversion rate and fees, which we neither set nor receive.' },
          { t: 'p', text: 'An order is complete when payment is confirmed and we send your confirmation. We may decline or cancel an order — for example where a price was displayed in error, a payment is flagged as fraudulent, or a product is withdrawn. If we cancel an order you have paid for, we refund it in full.' },
          { t: 'p', text: 'Where checkout is not yet open, you may send us a basket to reserve. A reservation is not a contract of sale, nothing is charged, and either side may walk away from it.' },
        ],
      },
      {
        h: 'Delivery of digital products',
        blocks: [
          { t: 'p', text: 'Digital products are delivered by download link shown on confirmation and sent by email, normally within minutes. It is your responsibility to give us a working email address. If your files do not arrive, contact us and we will deliver them manually — an undelivered email is not a failed order.' },
          { t: 'p', text: 'Download links remain valid for 12 months. You need a device capable of opening PDF files, and a free Canva account for products marked as editable in Canva.' },
        ],
      },
      {
        h: 'Licence: what you may do with what you buy',
        blocks: [
          { t: 'p', text: 'When you buy a digital product you receive a personal, non-exclusive, non-transferable licence to use it. You do not buy the copyright, which stays with Lymira FZ LLC.' },
          { t: 'h3', text: 'You may' },
          { t: 'list', items: [
            'Use the product for yourself, your household, your event or your classroom, as stated on the product page.',
            'Print it as many times as you need for that permitted use.',
            'Edit editable templates freely for that permitted use.',
          ] },
          { t: 'h3', text: 'You may not' },
          { t: 'list', items: [
            'Resell, share, gift, publish or redistribute the files, in whole or in part.',
            'Sell physical or digital items produced from our templates without a commercial licence from us.',
            'Claim authorship of the design, or remove our credit and copyright notices.',
            'Upload our files to a shared drive, template marketplace, print-on-demand service or AI training dataset.',
          ] },
          { t: 'p', text: 'Commercial, multi-classroom and whole-school licences are available. <a href="/contact/">Ask us</a> and we will quote you fairly.' },
        ],
      },
      {
        h: 'Refunds',
        blocks: [
          { t: 'p', text: 'Digital products are generally non-refundable because they are delivered instantly and cannot be returned. We do put things right when a file is faulty, wrong or materially not as described. The full terms are set out in our <a href="/refund-policy/">Refund and Digital Products Policy</a>, which forms part of these terms.' },
        ],
      },
      {
        h: 'Not professional advice',
        blocks: [
          { t: 'p', text: 'Our wellness, reflection, relationship and life resources, and everything published in Her Soul Remembered, are for general information and personal reflection. They are not medical, psychological, therapeutic, legal or financial advice, they do not diagnose or treat any condition, and they are not a substitute for care from a qualified professional. Use your own judgement and seek professional help where you need it.' },
        ],
      },
      {
        h: 'Liability',
        blocks: [
          { t: 'p', text: 'Nothing in these terms excludes liability that cannot lawfully be excluded. Subject to that, we are not liable for indirect or consequential loss, loss of profit, or loss arising from your use of or reliance on our content, and our total liability for any order is limited to the amount you paid for it.' },
          { t: 'p', text: 'We do our best to keep the site available but we do not guarantee uninterrupted access.' },
        ],
      },
      {
        h: 'Third-party links',
        blocks: [
          { t: 'p', text: 'Where we link to another site or service — Canva, our payment provider, social platforms — we are not responsible for their content or their terms. Read them yourself before you rely on them.' },
        ],
      },
      {
        h: 'Changes and governing law',
        blocks: [
          { t: 'p', text: 'We may update these terms; the version published when you place an order is the one that applies to it. These terms are governed by the laws of the United Arab Emirates, and disputes are subject to the courts of the United Arab Emirates.' },
          { t: 'p', text: 'Questions about these terms: <a href="mailto:hello@lymiracollective.com">hello@lymiracollective.com</a>.' },
        ],
      },
    ],
  },

  refund: {
    title: 'Refund & Digital Products Policy',
    metaTitle: 'Refund & Digital Products Policy',
    metaDescription:
      'How refunds work at LYMIRA for instant digital downloads and future physical products, including faulty files, wrong purchases and cancellations.',
    intro:
      'Digital products are delivered instantly and cannot be returned, so the ordinary idea of a return does not apply. This page explains exactly when we refund, when we replace and when we cannot — written to be read before you buy, not after.',
    highlights: [
      { title: 'Instant delivery', body: 'Files arrive within minutes. Nothing is posted to you.' },
      { title: 'Faulty file? Fixed or refunded', body: 'Tell us within 14 days and we solve it. Always.' },
      { title: 'No returns on downloads', body: 'Once downloaded, a file cannot be returned — so please read the specifications first.' },
    ],
    sections: [
      {
        h: 'What you are buying',
        blocks: [
          { t: 'p', text: 'Unless a product page says otherwise, you are buying a digital file. No physical item is produced, packed or shipped. Every product page states the format, what is included and the licence before you add anything to your cart.' },
          { t: 'p', text: 'Physical items — when our Wellness Products collection opens — will be clearly labelled as shipped items and will carry their own delivery and returns terms, set out below.' },
        ],
      },
      {
        h: 'When we refund',
        blocks: [
          { t: 'p', text: 'We refund or replace, at your choice, when:' },
          { t: 'list', items: [
            'The file is faulty, corrupted or will not open on a standard, up-to-date device.',
            'You received the wrong product.',
            'The product is materially not as described on its product page.',
            'You were charged twice for the same order.',
            'You bought it by accident and have not downloaded it — tell us within 14 days.',
          ] },
          { t: 'p', text: 'Contact us within 14 days of purchase at <a href="mailto:hello@lymiracollective.com">hello@lymiracollective.com</a> with your order number and, where relevant, a screenshot of the problem. We aim to resolve every case within 5 business days, and approved refunds are returned to the original payment method within 5–10 business days depending on your bank.' },
        ],
      },
      {
        h: 'When we cannot refund',
        blocks: [
          { t: 'list', items: [
            'You downloaded the files and simply changed your mind.',
            'You do not have, or do not wish to create, the free Canva account needed for an editable product — this is stated on every product page before purchase.',
            'You expected a physical item although the page stated it was a digital download.',
            'You want the design changed to something other than what was shown and described.',
            'Your printer, paper or home print settings produced a result you did not like. We include a printing guide with every printable, and we will happily help you troubleshoot.',
            'The request arrives more than 14 days after purchase, except where the file itself is faulty.',
          ] },
          { t: 'p', text: 'If you are not sure a product suits you, ask us first. We would much rather answer a question than take money for the wrong thing.' },
        ],
      },
      {
        h: 'Faulty or missing files',
        blocks: [
          { t: 'p', text: 'If your download link does not arrive, check your spam folder first, then email us from the address you ordered with. We deliver manually, usually the same day. A missing email is never treated as a delivered order.' },
          { t: 'p', text: 'If a file is damaged or a page is missing, we fix the file for everyone and send you the corrected version at no cost. If you would rather have your money back, you can have it.' },
        ],
      },
      {
        h: 'Licences and misuse',
        blocks: [
          { t: 'p', text: 'Refunds are not available where a product has been redistributed, resold or shared in breach of the licence in our <a href="/terms/">Terms of Service</a>. In those cases we may also withdraw access to the files.' },
        ],
      },
      {
        h: 'Physical products (future)',
        blocks: [
          { t: 'p', text: 'When physical products launch, they will carry the following terms: unused items in original condition may be returned within 14 days of delivery for a refund of the item price; return shipping is paid by the customer unless the item arrived damaged or incorrect; damaged or incorrect items are replaced or refunded in full, including shipping.' },
          { t: 'p', text: 'Nothing on this page removes any statutory consumer right you have under the law that applies to you.' },
        ],
      },
      {
        h: 'How to make a request',
        blocks: [
          { t: 'list', items: [
            'Email <a href="mailto:hello@lymiracollective.com">hello@lymiracollective.com</a> from the address used for the order.',
            'Include your order number and the product name.',
            'Tell us what went wrong, with a screenshot if there is something to see.',
            'We reply within 1–2 business days and resolve within 5.',
          ] },
          { t: 'p', text: 'A real person reads every one of these. If we get something wrong, tell us and we will fix it.' },
        ],
      },
    ],
  },
};
