'use strict';

const { esc } = require('../lib/html');
const { icon } = require('../lib/icons');
const { breadcrumbs, sectionHead, figure, button, assurances } = require('../lib/components');
const { renderBlocks } = require('../lib/html');

module.exports = function about(ctx) {
  const { site, pages, collections } = ctx;
  const page = pages.about;

  const main = `
  <div class="wrap">${breadcrumbs([{ label: 'Home', href: '/' }, { label: 'About' }])}</div>

  <section class="section section--tight">
    <div class="wrap">
      <div class="split split--wide-text">
        <div>
          <p class="kicker">${esc(page.kicker)}</p>
          <h1>${esc(page.heading)}</h1>
          <p class="lede">${esc(page.lede)}</p>
          <div class="btn-row" style="margin-top:1.75rem">
            ${button({ href: '/shop/', label: 'Shop the collection', variant: 'primary', icon: 'arrowRight' })}
            ${button({ href: '/find-your-more/', label: 'Our philosophy', variant: 'ghost' })}
          </div>
        </div>
        <div>${figure(page.heroImage, { ratio: '4/5', eager: true })}</div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      <div class="split split--wide-text" style="align-items:start">
        <div class="prose">
          ${page.sections
            .map(
              (s) => `<section>
                <h2 id="${esc(s.h.toLowerCase().replace(/[^a-z0-9]+/g, '-'))}">${esc(s.h)}</h2>
                ${renderBlocks(s.blocks)}
              </section>`
            )
            .join('')}
        </div>
        <aside>
          <div class="contact-card">
            <h3>The company</h3>
            <ul class="contact-list">
              <li>${icon('shield')}<span><strong>${esc(site.brand.legalName)}</strong><br>Registered in the ${esc(
    site.brand.location
  )}</span></li>
              <li>${icon('mail')}<a href="mailto:${esc(site.contact.email)}">${esc(site.contact.email)}</a></li>
              <li>${icon('clock')}<span>${esc(site.contact.hours)}</span></li>
              <li>${icon('globe')}<span>Trading internationally, priced in ${esc(site.currency.code)}</span></li>
            </ul>
          </div>
          <div class="contact-card">
            <h3>What we sell</h3>
            <ul class="prose-list" style="margin-bottom:0">
              ${collections.map((c) => `<li>${esc(c.title)}${c.comingSoon ? ' <span class="tag tag--soon">Soon</span>' : ''}</li>`).join('')}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  </section>

  <section class="section section--ivory2">
    <div class="wrap">
      ${sectionHead({ kicker: 'What guides us', heading: 'Four things we will not trade away', align: 'center' })}
      <ul class="values">
        ${page.values
          .map(
            (v) => `<li class="value reveal"><h3>${esc(v.title)}</h3><p>${esc(v.body)}</p></li>`
          )
          .join('')}
      </ul>
    </div>
  </section>

  <section class="section section--emerald">
    <div class="wrap">
      <div class="split">
        <div>
          <p class="kicker">Where we are going</p>
          <h2 style="color:var(--ivory)">Digital today. Objects next.</h2>
          <p class="lede" style="color:rgba(251,247,240,.8)">
            Our first physical collection — a small, curated line of wellness objects — is in sampling with a
            studio now. We will not sell one until we are happy holding it. Join the list to see the samples
            as they arrive.
          </p>
          <div class="btn-row" style="margin-top:1.5rem">
            ${button({ href: '#newsletter', label: 'Join the list', variant: 'light', icon: 'arrowRight' })}
            ${button({ href: '/contact/', label: 'Talk to us', variant: 'light' })}
          </div>
        </div>
        <div>
          ${assurances([
            { icon: 'leaf', title: 'In sampling', body: 'Materials chosen, forms under revision.' },
            { icon: 'globe', title: 'Made internationally', body: 'Sourced with small studios, not factories.' },
            { icon: 'clock', title: 'No release date yet', body: 'It arrives when it is right, not before.' },
            { icon: 'mail', title: 'First to know', body: 'The newsletter hears before anywhere else.' },
          ])}
        </div>
      </div>
    </div>
  </section>`;

  return {
    title: page.metaTitle,
    description: page.metaDescription,
    path: '/about/',
    main,
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        name: page.metaTitle,
        url: site.site.url + '/about/',
        description: page.metaDescription,
      },
    ],
  };
};
