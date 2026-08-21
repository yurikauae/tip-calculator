'use strict';

const { esc, money } = require('../lib/html');
const { icon } = require('../lib/icons');
const {
  button, sectionHead, productCard, collectionCard, postCard, testimonials, assurances, figure,
} = require('../lib/components');

module.exports = function home(ctx) {
  const { site, collections, products, posts, testimonialData } = ctx;

  const featuredProducts = products.filter((p) => p.featured).slice(0, 8);
  const featuredPosts = posts.slice(0, 3);
  const shopCollections = collections.slice(0, 6);

  const problems = [
    {
      icon: 'mail',
      title: 'An invitation, tonight',
      body: 'You need something beautiful by morning and you are not a designer. Edit it yourself, download it, send it.',
      href: '/shop/?collection=digital-invitations',
      label: 'Digital Invitations',
    },
    {
      icon: 'leaf',
      title: 'A week that got away',
      body: 'Not a crisis — just a fortnight that stopped being yours. Ten quiet minutes a day is usually enough to take it back.',
      href: '/shop/?collection=wellness-self-care',
      label: 'Wellness & Self-Care',
    },
    {
      icon: 'heart',
      title: 'A conversation you keep circling',
      body: 'You both know it is there. Questions worth asking, and two rules that make it safe to answer.',
      href: '/shop/?collection=life-relationships',
      label: 'Life & Relationships',
    },
    {
      icon: 'file',
      title: 'A room full of children at 8am',
      body: 'Resources that print properly in black and white and survive contact with a real classroom.',
      href: '/shop/?collection=teaching-activity',
      label: 'Teaching & Activity',
    },
  ];

  const main = `
  <section class="hero">
    <div class="hero__bg">
      <img src="/assets/images/home/hero.svg" alt="" role="presentation" fetchpriority="high">
    </div>
    <div class="wrap">
      <div class="hero__inner">
        <p class="kicker">${esc(site.brand.legalName)} · ${esc(site.brand.location)}</p>
        <h1 class="hero__title">Find Your <em>More.</em></h1>
        <p class="hero__lede">
          LYMIRA makes thoughtful digital tools and — soon — considered objects for the parts of life
          that deserve more attention than they get. Invitations, journals, wellness resources and
          honest tools for real relationships.
        </p>
        <div class="btn-row" style="margin-top:2rem">
          ${button({ href: '/shop/', label: 'Shop the collection', variant: 'light', icon: 'arrowRight' })}
          ${button({ href: '/find-your-more/', label: 'What we mean by more', variant: 'light' })}
        </div>
      </div>
      <div class="hero__marks">
        <span class="hero__mark">${icon('download')}Instant digital delivery</span>
        <span class="hero__mark">${icon('globe')}Worldwide, no shipping</span>
        <span class="hero__mark">${icon('sparkle')}Editable where it matters</span>
        <span class="hero__mark">${icon('shield')}Made by a real, small team</span>
      </div>
    </div>
  </section>

  <section class="section section--tight">
    <div class="wrap">
      ${sectionHead({
        kicker: 'Where we begin',
        heading: 'We start with a problem, not a mood board.',
        body:
          'Every LYMIRA product exists because someone we know needed it and could not find a good version. These are the four places we have started.',
      })}
      <div class="grid grid--4">
        ${problems
          .map(
            (p) => `<a class="value reveal" href="${p.href}" style="text-decoration:none">
              <span class="assurance__icon" style="margin-bottom:1rem">${icon(p.icon)}</span>
              <h3>${esc(p.title)}</h3>
              <p>${esc(p.body)}</p>
              <span class="link-arrow" style="margin-top:1rem">${esc(p.label)}${icon('arrowRight')}</span>
            </a>`
          )
          .join('')}
      </div>
    </div>
  </section>

  <section class="section section--ivory2" id="collections">
    <div class="wrap">
      ${sectionHead({
        kicker: 'Collections',
        heading: 'Six ways in',
        body: 'Digital today, physical next. Each collection solves a different ordinary problem.',
        link: { href: '/shop/', label: 'Browse the full shop' },
      })}
      <div class="grid grid--3">
        ${shopCollections.map((c) => collectionCard(c)).join('')}
      </div>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      ${sectionHead({
        kicker: 'Featured',
        heading: 'Made to be used, not admired',
        body:
          'A first look at the LYMIRA catalogue. Products marked as examples show our direction while the first collection is finalised.',
        link: { href: '/shop/', label: 'See everything' },
      })}
      <div class="grid grid--3">
        ${featuredProducts.map((p) => productCard(p, ctx)).join('')}
      </div>
    </div>
  </section>

  <section class="section section--emerald">
    <div class="wrap">
      <div class="split split--wide-text">
        <div>
          <p class="kicker">Our philosophy</p>
          <h2 style="color:var(--ivory)">More is not the same as bigger.</h2>
          <p class="lede" style="color:rgba(251,247,240,.8)">
            Find Your More is a question rather than a programme: what would make this week feel like yours?
            Some people answer it with rest. Some answer it with ambition they have been sitting on for years.
            Both are correct, and the difference is the entire point.
          </p>
          <div class="btn-row" style="margin-top:1.75rem">
            ${button({ href: '/find-your-more/', label: 'Read the philosophy', variant: 'light', icon: 'arrowRight' })}
          </div>
        </div>
        <div>
          ${assurances([
            { icon: 'sparkle', title: 'Notice', body: 'One honest look at where the week actually goes.' },
            { icon: 'leaf', title: 'Clear', body: 'Remove a drain before you add a practice.' },
            { icon: 'clock', title: 'Anchor', body: 'Two or three small fixed points, kept badly.' },
            { icon: 'heart', title: 'Deepen', body: 'Go further into the life you already have.' },
          ])}
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      <div class="split split--reverse">
        <div>
          ${figure(
            { src: '/assets/images/home/story.svg', alt: 'A quiet desk with paper, a pen and warm morning light' },
            { ratio: '4/5' }
          )}
        </div>
        <div>
          <p class="kicker">The brand</p>
          <h2>It began with an invitation, in a hurry, at eleven at night.</h2>
          <p class="lede">
            A friend needed something beautiful by morning and spent an evening between templates that were
            either expensive and rigid or free and slightly embarrassing. That evening turned into a question
            we have not stopped asking: where else does ordinary life hand people a small, solvable problem —
            and hand them a bad answer?
          </p>
          <p>
            LYMIRA is a UAE-registered lifestyle, digital products and wellness brand built to answer those
            questions properly. Useful first, beautiful second, honestly priced, and open to anyone — women and
            men — who wants more from an ordinary week.
          </p>
          <div class="btn-row" style="margin-top:1.5rem">
            ${button({ href: '/about/', label: 'About LYMIRA', variant: 'ghost', icon: 'arrowRight' })}
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section section--sand">
    <div class="wrap">
      ${sectionHead({
        kicker: 'Her Soul Remembered',
        heading: 'The journal',
        body:
          'An editorial journal on healing, identity, growth and lived experience — where the thinking behind the products happens in public.',
        link: { href: '/journal/', label: 'Read the journal' },
      })}
      <div class="grid grid--3">
        ${featuredPosts.map((p) => postCard(p)).join('')}
      </div>
    </div>
  </section>

  ${testimonials(testimonialData)}

  <section class="section section--tight section--ivory2">
    <div class="wrap">
      ${assurances([
        { icon: 'download', title: 'Instant delivery', body: 'Files arrive the moment your order is confirmed.' },
        { icon: 'file', title: 'Clearly digital', body: 'Every download says so before you buy. No surprises.' },
        { icon: 'sparkle', title: 'Editable in Canva', body: 'Change names, dates and colours as often as you like.' },
        { icon: 'shield', title: 'A person answers', body: `Write to ${esc(site.contact.email)} and we reply.` },
      ])}
    </div>
  </section>`;

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Featured LYMIRA products',
      itemListElement: featuredProducts.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: `${site.site.url}/shop/${p.slug}/`,
        name: p.title,
      })),
    },
  ];

  return {
    title: 'Home',
    description:
      'LYMIRA is a UAE lifestyle, digital products and wellness brand. Digital invitations, journals, wellness and relationship resources made to help you find your more.',
    path: '/',
    main,
    structuredData,
  };
};
