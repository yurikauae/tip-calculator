'use strict';

const { esc, attr } = require('../lib/html');
const { icon } = require('../lib/icons');
const { productCard, sectionHead, assurances, breadcrumbs } = require('../lib/components');

module.exports = function shop(ctx) {
  const { site, collections, products } = ctx;

  const countFor = (id) => products.filter((p) => p.collection === id).length;

  const filterGroup = (title, name, options) => `
    <div class="filter-group">
      <h2 class="filter-group__title">${esc(title)}</h2>
      <ul class="filter-list">
        ${options
          .map(
            (o) => `<li>
              <button class="filter-btn" type="button" data-filter="${attr(name)}" data-value="${attr(o.value)}"
                data-label="${attr(o.label)}" aria-pressed="${o.value === 'all' ? 'true' : 'false'}">
                <span>${esc(o.label)}</span>${o.count != null ? `<span class="count">${o.count}</span>` : ''}
              </button>
            </li>`
          )
          .join('')}
      </ul>
    </div>`;

  const main = `
  <div class="wrap">${breadcrumbs([{ label: 'Home', href: '/' }, { label: 'Shop' }])}</div>

  <section class="page-head">
    <div class="wrap page-head__inner">
      <p class="kicker">The shop</p>
      <h1>Thoughtful things, delivered instantly</h1>
      <p class="lede">
        Digital products you can use today — invitations, journals, planners, wellness and relationship
        resources, and classroom-ready activity packs. Physical wellness products are in development.
      </p>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      <div class="shop-layout">
        <aside class="filters" aria-label="Product filters">
          <form class="shop-search" role="search" onsubmit="return false">
            <label class="sr-only" for="shop-search">Search products</label>
            ${icon('search')}
            <input class="input" type="search" id="shop-search" data-shop-search placeholder="Search products…" autocomplete="off">
          </form>
          ${filterGroup('Collection', 'collection', [
            { value: 'all', label: 'All collections', count: products.length },
            ...collections.map((c) => ({ value: c.id, label: c.title, count: countFor(c.id) })),
          ])}
          ${filterGroup('Product type', 'type', [
            { value: 'all', label: 'Everything' },
            { value: 'digital', label: 'Digital downloads' },
            { value: 'physical', label: 'Physical items' },
          ])}
          ${filterGroup('Availability', 'availability', [
            { value: 'all', label: 'Any' },
            { value: 'available', label: 'Available now' },
            { value: 'coming-soon', label: 'Coming soon' },
          ])}
          <div class="filter-group">
            <button class="btn btn--ghost btn--sm btn--block" type="button" data-clear-filters><span>Clear all filters</span></button>
          </div>
        </aside>

        <div>
          <div class="shop-toolbar">
            <p class="shop-count" data-shop-count>${products.length} products</p>
            <label class="sr-only" for="shop-sort">Sort products</label>
            <select class="select" id="shop-sort" data-sort style="max-width:14rem">
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="title">Alphabetical</option>
            </select>
          </div>
          <div class="chip-row" data-active-filters hidden></div>

          <div class="grid grid--3" data-product-grid>
            ${products.map((p) => productCard(p, ctx)).join('')}
          </div>

          <div class="shop-empty" data-shop-empty hidden>
            <h2>Nothing matches that yet</h2>
            <p class="lede">Try a different word, or clear the filters to see everything.</p>
            <button class="btn btn--ghost" type="button" data-clear-filters><span>Show all products</span></button>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section section--tight section--ivory2">
    <div class="wrap">
      ${sectionHead({
        kicker: 'Buying a digital product',
        heading: 'What to expect',
        align: 'center',
      })}
      ${assurances([
        { icon: 'download', title: 'Files, not parcels', body: 'Digital products are downloads. Nothing is posted to you.' },
        { icon: 'clock', title: 'Delivered in minutes', body: 'Your link appears on confirmation and lands in your inbox.' },
        { icon: 'sparkle', title: 'Yours to edit', body: 'Canva-editable products can be changed as often as you like.' },
        { icon: 'shield', title: 'Faulty file? Fixed', body: 'We repair or refund any file that does not work. Always.' },
      ])}
      <p class="text-center" style="margin-top:2rem">
        <a class="link-arrow" href="/refund-policy/">Read the refund and digital products policy${icon('arrowRight')}</a>
      </p>
    </div>
  </section>`;

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'LYMIRA Shop',
      url: `${site.site.url}/shop/`,
      description: 'Digital invitations, journals, planners, wellness and relationship resources from LYMIRA.',
      hasPart: collections.map((c) => ({
        '@type': 'CollectionPage',
        name: c.title,
        url: `${site.site.url}/shop/?collection=${c.id}`,
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: site.site.url + '/' },
        { '@type': 'ListItem', position: 2, name: 'Shop', item: site.site.url + '/shop/' },
      ],
    },
  ];

  return {
    title: 'Shop — digital products, journals and wellness resources',
    description:
      'Browse LYMIRA: digital invitations, journals and planners, wellness and self-care resources, life and relationship tools, and teaching activity packs. Instant downloads, priced in AED.',
    path: '/shop/',
    main,
    structuredData,
  };
};
