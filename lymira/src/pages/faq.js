'use strict';

const { esc, attr, strip, slugify } = require('../lib/html');
const { icon } = require('../lib/icons');
const { breadcrumbs, button } = require('../lib/components');

module.exports = function faqPage(ctx) {
  const { site, faq } = ctx;

  const main = `
  <div class="wrap">${breadcrumbs([{ label: 'Home', href: '/' }, { label: 'FAQ' }])}</div>

  <section class="page-head">
    <div class="wrap page-head__inner">
      <p class="kicker">Answers</p>
      <h1>Frequently asked questions</h1>
      <p class="lede">
        Downloads, editing, refunds, licences and how LYMIRA works. Search below — it looks inside every
        answer, not only the questions.
      </p>
      <form class="shop-search" role="search" style="margin-top:1.75rem;max-width:32rem" onsubmit="return false">
        <label class="sr-only" for="faq-search">Search the FAQ</label>
        ${icon('search')}
        <input class="input" type="search" id="faq-search" data-faq-search placeholder="Try “refund”, “Canva”, “download”…" autocomplete="off">
      </form>
      <p class="field__help" data-faq-count role="status" aria-live="polite" style="margin-top:0.75rem"></p>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      <div class="faq-layout">
        <nav class="faq-nav" aria-label="FAQ categories">
          <h2 class="filter-group__title">Categories</h2>
          <ul>
            ${faq
              .map((group) => `<li><a href="#${attr(slugify(group.category))}">${esc(group.category)}</a></li>`)
              .join('')}
            <li><a href="/contact/">Still stuck? Ask us</a></li>
          </ul>
        </nav>

        <div>
          ${faq
            .map(
              (group) => `<section class="faq-group" id="${attr(slugify(group.category))}" data-faq-group>
                <h2 class="faq-group__title">${esc(group.category)}</h2>
                <div class="accordion" data-accordion>
                  ${group.items
                    .map((item, i) => {
                      const id = `${slugify(group.category)}-${i}`;
                      const search = attr(`${item.q} ${strip(item.a)}`.toLowerCase());
                      return `<div class="accordion__item" data-faq-item data-search="${search}">
                        <h3 style="margin:0">
                          <button class="accordion__trigger" type="button" aria-expanded="false" aria-controls="faq-${attr(id)}">
                            <span>${esc(item.q)}</span>${icon('chevronDown')}
                          </button>
                        </h3>
                        <div class="accordion__panel" id="faq-${attr(id)}" hidden>
                          <div><p>${item.a}</p></div>
                        </div>
                      </div>`;
                    })
                    .join('')}
                </div>
              </section>`
            )
            .join('')}

          <div class="shop-empty" data-faq-empty hidden>
            <h2>No answer matches that</h2>
            <p class="lede">Ask us directly and we will answer within 1–2 business days.</p>
            ${button({ href: '/contact/', label: 'Contact LYMIRA', variant: 'primary', icon: 'arrowRight' })}
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section section--tight section--ivory2">
    <div class="wrap text-center">
      <h2>Still have a question?</h2>
      <p class="lede" style="max-width:38rem;margin-inline:auto">
        Write to <a href="mailto:${attr(site.contact.email)}">${esc(site.contact.email)}</a> — a person reads every message.
      </p>
      <div class="btn-row" style="justify-content:center;margin-top:1.5rem">
        ${button({ href: '/contact/', label: 'Contact us', variant: 'primary', icon: 'arrowRight' })}
        ${button({ href: '/refund-policy/', label: 'Refund policy', variant: 'ghost' })}
      </div>
    </div>
  </section>`;

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faq.flatMap((group) =>
        group.items.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: strip(item.a) },
        }))
      ),
    },
  ];

  return {
    title: 'FAQ — downloads, refunds, licences and editing',
    description:
      'Answers about LYMIRA digital downloads, Canva-editable templates, refunds, licences, payment and delivery. Searchable, plainly written, and updated as we grow.',
    path: '/faq/',
    main,
    structuredData,
  };
};
