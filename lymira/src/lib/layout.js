'use strict';

const { esc, attr, truncate, jsonLd } = require('./html');
const { icon, wordmark, monogram } = require('./icons');
const { newsletter } = require('./components');

/* -------------------------------------------------------------------------- */
/* Header                                                                      */
/* -------------------------------------------------------------------------- */

function announcementBar(site) {
  const a = site.announcement;
  if (!a.enabled || !a.messages.length) return '';
  return `<div class="announce" data-announce>
    <div class="wrap announce__inner">
      <p class="announce__messages" role="status" aria-live="polite">
        ${a.messages
          .map(
            (m, i) =>
              `<span class="announce__msg${i === 0 ? ' is-active' : ''}" data-announce-msg>${esc(m)}</span>`
          )
          .join('')}
      </p>
      ${a.link ? `<a class="announce__link" href="${attr(a.link.href)}">${esc(a.link.label)}${icon('arrowRight')}</a>` : ''}
    </div>
  </div>`;
}

function header(site, { path, collections }) {
  const isActive = (href) =>
    href === '/' ? path === '/' : path.startsWith(href.split('?')[0]) && href !== '/';

  const shopMenu = `<div class="mega" data-mega hidden>
    <div class="wrap mega__inner">
      <div class="mega__cols">
        ${collections
          .map(
            (c) => `<a class="mega__item" href="/shop/?collection=${attr(c.id)}">
              <span class="mega__title">${esc(c.title)}${c.comingSoon ? ' <span class="tag tag--soon">Soon</span>' : ''}</span>
              <span class="mega__desc">${esc(c.kicker)}</span>
            </a>`
          )
          .join('')}
      </div>
      <div class="mega__aside">
        <p class="kicker">New here?</p>
        <p>Every digital product is delivered instantly, editable where marked, and priced to be used rather than admired.</p>
        <a class="link-arrow" href="/shop/">Browse everything${icon('arrowRight')}</a>
      </div>
    </div>
  </div>`;

  return `${announcementBar(site)}
  <header class="header" data-header>
    <div class="wrap header__inner">
      <a class="header__brand" href="/" aria-label="LYMIRA — home">
        ${wordmark({ className: 'wordmark wordmark--header', title: 'LYMIRA home' })}
      </a>

      <nav class="header__nav" aria-label="Primary">
        <ul class="nav-list">
          <li class="nav-list__item has-mega">
            <a class="nav-link${path.startsWith('/shop') ? ' is-active' : ''}" href="/shop/" data-mega-trigger aria-expanded="false">
              Shop${icon('chevronDown', 'class="nav-link__chev"')}
            </a>
          </li>
          ${site.nav.primary
            .filter((l) => l.href !== '/shop/')
            .map(
              (l) =>
                `<li class="nav-list__item"><a class="nav-link${isActive(l.href) ? ' is-active' : ''}" href="${attr(
                  l.href
                )}">${esc(l.label)}</a></li>`
            )
            .join('')}
        </ul>
      </nav>

      <div class="header__actions">
        <button class="icon-btn" type="button" data-search-toggle aria-expanded="false" aria-controls="site-search" aria-label="Search products">
          ${icon('search')}
        </button>
        <a class="icon-btn icon-btn--cart" href="/cart/" aria-label="Cart">
          ${icon('cart')}
          <span class="cart-count" data-cart-count hidden>0</span>
        </a>
        <button class="icon-btn icon-btn--menu" type="button" data-menu-toggle aria-expanded="false" aria-controls="mobile-menu" aria-label="Open menu">
          ${icon('menu', 'class="icon-menu"')}${icon('close', 'class="icon-close"')}
        </button>
      </div>
    </div>
    ${shopMenu}

    <div class="site-search" id="site-search" data-search-panel hidden>
      <form class="wrap site-search__form" action="/shop/" method="get" role="search">
        <label class="sr-only" for="site-search-input">Search LYMIRA products</label>
        ${icon('search', 'class="site-search__icon"')}
        <input class="input site-search__input" type="search" id="site-search-input" name="q"
          placeholder="Search invitations, journals, wellness…" autocomplete="off">
        <button class="btn btn--primary btn--sm" type="submit"><span>Search</span></button>
        <button class="icon-btn" type="button" data-search-close aria-label="Close search">${icon('close')}</button>
      </form>
    </div>
  </header>

  <div class="drawer" id="mobile-menu" data-drawer hidden>
    <nav class="drawer__inner" aria-label="Mobile">
      <ul class="drawer__list">
        ${site.nav.primary
          .map((l) => `<li><a href="${attr(l.href)}">${esc(l.label)}</a></li>`)
          .join('')}
      </ul>
      <p class="drawer__label">Collections</p>
      <ul class="drawer__list drawer__list--sub">
        ${collections
          .map(
            (c) =>
              `<li><a href="/shop/?collection=${attr(c.id)}">${esc(c.title)}${
                c.comingSoon ? ' <span class="tag tag--soon">Soon</span>' : ''
              }</a></li>`
          )
          .join('')}
      </ul>
      <div class="drawer__foot">
        <a class="btn btn--primary btn--block" href="/cart/"><span>View cart</span>${icon('cart', 'class="btn__icon"')}</a>
        <a class="drawer__mail" href="mailto:${attr(site.contact.email)}">${icon('mail')}${esc(site.contact.email)}</a>
      </div>
    </nav>
  </div>
  <div class="scrim" data-scrim hidden></div>`;
}

/* -------------------------------------------------------------------------- */
/* Footer                                                                      */
/* -------------------------------------------------------------------------- */

function footer(site) {
  const year = new Date().getFullYear();
  return `<footer class="footer">
    <div class="wrap footer__top">
      <div class="footer__brand">
        <span class="footer__mark">${monogram(44)}</span>
        ${wordmark({ className: 'wordmark wordmark--footer', title: 'LYMIRA' })}
        <p class="footer__tagline">${esc(site.brand.tagline)}</p>
        <p class="footer__pitch">${esc(site.brand.shortPitch)}</p>
        <ul class="social">
          ${site.social
            .map(
              (s) =>
                `<li><a href="${attr(s.href)}" aria-label="${attr(s.label)}"${
                  s.href.startsWith('http') ? ' rel="noopener noreferrer" target="_blank"' : ''
                }>${icon(s.icon)}</a></li>`
            )
            .join('')}
        </ul>
      </div>
      <div class="footer__cols">
        ${site.nav.footer
          .map(
            (col) => `<nav class="footer__col" aria-label="${attr(col.heading)}">
              <h2 class="footer__heading">${esc(col.heading)}</h2>
              <ul>${col.links.map((l) => `<li><a href="${attr(l.href)}">${esc(l.label)}</a></li>`).join('')}</ul>
            </nav>`
          )
          .join('')}
        <div class="footer__col">
          <h2 class="footer__heading">Contact</h2>
          <ul>
            <li><a href="mailto:${attr(site.contact.email)}">${esc(site.contact.email)}</a></li>
            <li><span>${esc(site.contact.hours)}</span></li>
            <li><span>${esc(site.contact.region)}</span></li>
          </ul>
        </div>
      </div>
    </div>
    <div class="wrap footer__bottom">
      <p>© ${year} ${esc(site.brand.legalName)}. All rights reserved.</p>
      <p class="footer__note">${esc(site.currency.note)}</p>
    </div>
  </footer>`;
}

/* -------------------------------------------------------------------------- */
/* Page shell                                                                  */
/* -------------------------------------------------------------------------- */

/**
 * @param {object} opts
 *  title, description, path, ogImage, ogType, structuredData[], bodyClass,
 *  main (html), showNewsletter (bool), noindex (bool), headExtra, bodyEnd
 */
function layout(opts, ctx) {
  const { site, collections } = ctx;
  const fullTitle =
    opts.path === '/'
      ? `LYMIRA — ${site.brand.tagline} Digital products, wellness and lifestyle`
      : /LYMIRA/i.test(opts.title)
      ? opts.title // the page title already carries the brand; do not repeat it
      : site.seo.titleTemplate.replace('%s', opts.title);
  const description = truncate(opts.description || site.seo.defaultDescription);
  const canonical = site.site.url + opts.path;
  const ogImage = site.site.url + (opts.ogImage || site.site.defaultOgImage);

  const graph = [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'LYMIRA',
      legalName: site.brand.legalName,
      url: site.site.url,
      logo: site.site.url + '/assets/images/logo-mark.svg',
      email: site.contact.email,
      slogan: site.brand.tagline,
      address: { '@type': 'PostalAddress', addressCountry: 'AE' },
      sameAs: site.social.filter((s) => s.href.startsWith('http')).map((s) => s.href),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'LYMIRA',
      url: site.site.url,
      potentialAction: {
        '@type': 'SearchAction',
        target: `${site.site.url}/shop/?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    },
    ...(opts.structuredData || []),
  ];

  return `<!doctype html>
<html lang="${attr(site.site.locale)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${attr(description)}">
<meta name="theme-color" content="${attr(site.site.themeColor)}">
<link rel="canonical" href="${attr(canonical)}">
${opts.noindex ? '<meta name="robots" content="noindex,follow">' : '<meta name="robots" content="index,follow">'}
<meta property="og:site_name" content="LYMIRA">
<meta property="og:type" content="${attr(opts.ogType || 'website')}">
<meta property="og:title" content="${attr(fullTitle)}">
<meta property="og:description" content="${attr(description)}">
<meta property="og:url" content="${attr(canonical)}">
<meta property="og:image" content="${attr(ogImage)}">
<meta property="og:locale" content="en_AE">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${attr(fullTitle)}">
<meta name="twitter:description" content="${attr(description)}">
<meta name="twitter:image" content="${attr(ogImage)}">
<link rel="icon" href="/assets/images/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/images/logo-mark.svg">
<link rel="sitemap" type="application/xml" href="/sitemap.xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Jost:wght@300;400;500;600&display=swap">
<link rel="stylesheet" href="/assets/css/styles.css">
${graph.map((d) => jsonLd(d)).join('\n')}
${opts.headExtra || ''}
</head>
<body class="${attr(opts.bodyClass || '')}">
<a class="skip-link" href="#main">Skip to content</a>
${header(site, { path: opts.path, collections })}
<main id="main" tabindex="-1">
${opts.main}
${opts.showNewsletter === false ? '' : newsletter(site, { id: 'newsletter' })}
</main>
${footer(site)}
<div class="toast" data-toast role="status" aria-live="polite" hidden></div>
<script src="/assets/js/config.js" defer></script>
<script src="/assets/js/store.js" defer></script>
<script src="/assets/js/app.js" defer></script>
${opts.bodyEnd || ''}
</body>
</html>`;
}

module.exports = { layout };
