'use strict';

const { esc, attr, slugify, renderBlocks } = require('../lib/html');
const { icon } = require('../lib/icons');
const { breadcrumbs } = require('../lib/components');

/**
 * Shared renderer for Privacy, Terms and the Refund / Digital Products Policy.
 */
module.exports = function legal(page, path, ctx) {
  const { site } = ctx;

  const main = `
  <div class="wrap">${breadcrumbs([{ label: 'Home', href: '/' }, { label: page.title }])}</div>

  <section class="page-head">
    <div class="wrap page-head__inner">
      <p class="kicker">${esc(site.brand.legalName)}</p>
      <h1>${esc(page.title)}</h1>
      <p class="lede">${esc(page.intro)}</p>
      <p class="field__help" style="margin-top:1rem">Last updated ${esc(site.legal.lastUpdated)}</p>
    </div>
  </section>

  ${
    page.highlights
      ? `<section class="section section--tight">
          <div class="wrap">
            <div class="grid grid--3">
              ${page.highlights
                .map(
                  (h) => `<div class="value reveal"><h3>${esc(h.title)}</h3><p>${esc(h.body)}</p></div>`
                )
                .join('')}
            </div>
          </div>
        </section>`
      : ''
  }

  <section class="section">
    <div class="wrap">
      <div class="faq-layout">
        <nav class="faq-nav" aria-label="On this page">
          <h2 class="filter-group__title">On this page</h2>
          <ul>
            ${page.sections
              .map((s) => `<li><a href="#${attr(slugify(s.h))}">${esc(s.h)}</a></li>`)
              .join('')}
          </ul>
        </nav>
        <div class="prose" style="max-width:44rem">
          ${page.sections
            .map(
              (s) => `<section>
                <h2 id="${attr(slugify(s.h))}">${esc(s.h)}</h2>
                ${renderBlocks(s.blocks)}
              </section>`
            )
            .join('')}
          <hr>
          <p>
            Questions about this page? Write to
            <a href="mailto:${attr(site.contact.email)}">${esc(site.contact.email)}</a>.
          </p>
          <p class="field__help">
            ${esc(site.brand.legalName)} · ${esc(site.legal.jurisdiction)} · Governed by ${esc(site.legal.governingLaw)}.
          </p>
        </div>
      </div>
    </div>
  </section>

  <section class="section section--tight section--ivory2">
    <div class="wrap text-center">
      <p class="italic-note">Plain answers to everyday questions live in the FAQ.</p>
      <p style="margin-top:1rem"><a class="link-arrow" href="/faq/">Read the FAQ${icon('arrowRight')}</a></p>
    </div>
  </section>`;

  return {
    title: page.metaTitle,
    description: page.metaDescription,
    path,
    showNewsletter: false,
    main,
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: page.metaTitle,
        url: site.site.url + path,
        description: page.metaDescription,
        dateModified: '2026-08-19',
        publisher: { '@type': 'Organization', name: site.brand.legalName },
      },
    ],
  };
};
