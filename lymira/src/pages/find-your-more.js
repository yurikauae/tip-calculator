'use strict';

const { esc } = require('../lib/html');
const { icon } = require('../lib/icons');
const { breadcrumbs, sectionHead, button, productCard, figure } = require('../lib/components');

module.exports = function findYourMore(ctx) {
  const { site, pages, products } = ctx;
  const page = pages.findYourMore;

  const supporting = products
    .filter((p) => ['wellness-self-care', 'journals-planners'].includes(p.collection) && p.status === 'available')
    .slice(0, 3);

  const main = `
  <div class="wrap">${breadcrumbs([{ label: 'Home', href: '/' }, { label: 'Find Your More' }])}</div>

  <section class="hero">
    <div class="hero__bg">
      <img src="${esc(page.heroImage.src)}" alt="" role="presentation" fetchpriority="high">
    </div>
    <div class="wrap">
      <div class="hero__inner">
        <p class="kicker">${esc(page.kicker)}</p>
        <h1 class="hero__title">Find Your <em>More.</em></h1>
        <p class="hero__lede">${esc(page.lede)}</p>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="wrap wrap--narrow">
      <div class="prose" style="max-width:none">
        ${page.intro.map((t) => `<p class="lede">${esc(t)}</p>`).join('')}
      </div>
    </div>
  </section>

  <section class="section section--emerald">
    <div class="wrap">
      ${sectionHead({
        kicker: 'The four movements',
        heading: 'Notice. Clear. Anchor. Deepen.',
        body: 'Not a programme to complete — a shape to move through, in whatever order your life allows.',
      })}
      <ol class="steps">
        ${page.pillars
          .map(
            (p) => `<li class="step reveal">
              <span class="step__num">${esc(p.number)}</span>
              <h3 style="color:var(--ivory)">${esc(p.title)}</h3>
              <p>${esc(p.body)}</p>
              <p class="step__practice">${esc(p.practice)}</p>
            </li>`
          )
          .join('')}
      </ol>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      ${sectionHead({ kicker: 'Honesty first', heading: esc(page.beliefs.heading), align: 'center' })}
      <div class="compare">
        <div class="compare__col compare__col--is">
          <h3>What it is</h3>
          <ul>${page.beliefs.is.map((i) => `<li>${icon('check')}<span>${esc(i)}</span></li>`).join('')}</ul>
        </div>
        <div class="compare__col compare__col--isnot">
          <h3>What it is not</h3>
          <ul>${page.beliefs.isNot.map((i) => `<li>${icon('close')}<span>${esc(i)}</span></li>`).join('')}</ul>
        </div>
      </div>
      <aside class="prose-note" style="max-width:52rem;margin:2.5rem auto 0">
        <p>${esc(page.disclaimer)}</p>
      </aside>
    </div>
  </section>

  <section class="section section--ivory2">
    <div class="wrap">
      ${sectionHead({
        kicker: 'Where to start',
        heading: 'Resources that put it into practice',
        body: 'Short, practical and repeatable. Nothing here needs a free month or a different personality.',
        link: { href: '/shop/?collection=wellness-self-care', label: 'All wellness resources' },
      })}
      <div class="grid grid--3">${supporting.map((p) => productCard(p, ctx)).join('')}</div>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      <div class="split split--reverse">
        <div>${figure(
          { src: '/assets/images/find-your-more/practice.svg', alt: 'A pair of hands resting on an open notebook in soft daylight' },
          { ratio: '4/5' }
        )}</div>
        <div>
          <p class="kicker">Begin</p>
          <h2>${esc(page.closing.heading)}</h2>
          <p class="lede">${esc(page.closing.body)}</p>
          <div class="btn-row" style="margin-top:1.75rem">
            ${button({ href: '/journal/', label: 'Read the journal', variant: 'ghost', icon: 'arrowRight' })}
            ${button({ href: '/shop/', label: 'Browse the shop', variant: 'primary' })}
          </div>
        </div>
      </div>
    </div>
  </section>`;

  return {
    title: page.metaTitle,
    description: page.metaDescription,
    path: '/find-your-more/',
    main,
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: page.metaTitle,
        url: site.site.url + '/find-your-more/',
        description: page.metaDescription,
      },
    ],
  };
};
