'use strict';

const { esc, attr, money, formatDate, cx } = require('./html');
const { icon, monogram } = require('./icons');

/* -------------------------------------------------------------------------- */
/* Small building blocks                                                       */
/* -------------------------------------------------------------------------- */

function button({ href, label, variant = 'primary', size = '', icon: iconName, attrs = '', type }) {
  const cls = cx('btn', `btn--${variant}`, size && `btn--${size}`);
  const inner = `<span>${esc(label)}</span>${iconName ? icon(iconName, 'class="btn__icon"') : ''}`;
  if (href) return `<a class="${cls}" href="${attr(href)}" ${attrs}>${inner}</a>`;
  return `<button class="${cls}" type="${attr(type || 'button')}" ${attrs}>${inner}</button>`;
}

function sectionHead({ kicker, heading, body, align = 'left', link, id }) {
  return `<header class="section-head section-head--${align}"${id ? ` id="${attr(id)}"` : ''}>
    ${kicker ? `<p class="kicker">${esc(kicker)}</p>` : ''}
    <h2 class="section-head__title">${heading}</h2>
    ${body ? `<p class="section-head__body">${body}</p>` : ''}
    ${link ? `<p class="section-head__link"><a class="link-arrow" href="${attr(link.href)}">${esc(link.label)}${icon('arrowRight')}</a></p>` : ''}
  </header>`;
}

function breadcrumbs(trail) {
  return `<nav class="breadcrumbs" aria-label="Breadcrumb"><ol>
    ${trail
      .map((item, i) =>
        i === trail.length - 1
          ? `<li><span aria-current="page">${esc(item.label)}</span></li>`
          : `<li><a href="${attr(item.href)}">${esc(item.label)}</a></li>`
      )
      .join('')}
  </ol></nav>`;
}

/** Responsive figure with lazy loading and required alt text. */
function figure(image, { ratio = '4/5', className = '', eager = false, sizes } = {}) {
  if (!image || !image.src) return '';
  return `<div class="media ${className}" style="--ratio:${ratio}">
    <img src="${attr(image.src)}" alt="${attr(image.alt || '')}" loading="${eager ? 'eager' : 'lazy'}" decoding="async"${
    eager ? ' fetchpriority="high"' : ''
  }${sizes ? ` sizes="${attr(sizes)}"` : ''}>
  </div>`;
}

/* -------------------------------------------------------------------------- */
/* Product card                                                                */
/* -------------------------------------------------------------------------- */

function productBadges(product) {
  const out = [];
  if (product.status === 'coming-soon') out.push(`<span class="tag tag--soon">Coming soon</span>`);
  if (product.example) out.push(`<span class="tag tag--example">Example product</span>`);
  if (product.type === 'digital') out.push(`<span class="tag tag--digital">${icon('download')}Digital download</span>`);
  if (product.canvaEditable) out.push(`<span class="tag tag--canva">Editable in Canva</span>`);
  return out.join('');
}

function productCard(product, ctx) {
  const { currency, collectionsById } = ctx;
  const collection = collectionsById[product.collection];
  const url = `/shop/${product.slug}/`;
  const available = product.status === 'available';
  const payload = attr(
    JSON.stringify({
      slug: product.slug,
      title: product.title,
      price: product.price,
      type: product.type,
      image: product.images && product.images[0] ? product.images[0].src : '',
      url,
    })
  );
  const searchText = attr(
    [product.title, product.excerpt, collection ? collection.title : '', (product.tags || []).join(' ')]
      .join(' ')
      .toLowerCase()
  );

  return `<article class="card product-card reveal"
    data-product
    data-collection="${attr(product.collection)}"
    data-type="${attr(product.type)}"
    data-status="${attr(product.status)}"
    data-price="${attr(product.price == null ? '' : product.price)}"
    data-title="${attr(product.title.toLowerCase())}"
    data-search="${searchText}">
    <a class="card__media-link" href="${attr(url)}" tabindex="-1" aria-hidden="true">
      ${figure(product.images && product.images[0], { ratio: '4/5', className: 'card__media' })}
    </a>
    <div class="card__body">
      <div class="card__tags">${productBadges(product)}</div>
      <h3 class="card__title"><a href="${attr(url)}">${esc(product.title)}</a></h3>
      ${collection ? `<p class="card__meta">${esc(collection.title)}</p>` : ''}
      <p class="card__excerpt">${esc(product.excerpt)}</p>
      <div class="card__foot">
        <p class="price">
          <span class="price__now">${money(product.price, currency)}</span>
          ${product.compareAt ? `<s class="price__was">${money(product.compareAt, currency)}</s>` : ''}
        </p>
        ${
          available
            ? `<button class="btn btn--quiet btn--sm" type="button" data-add-to-cart data-product-json="${payload}">
                <span>Add to cart</span>${icon('plus', 'class="btn__icon"')}
               </button>`
            : `<a class="btn btn--quiet btn--sm" href="${attr(url)}"><span>Notify me</span>${icon('arrowRight', 'class="btn__icon"')}</a>`
        }
      </div>
    </div>
  </article>`;
}

/* -------------------------------------------------------------------------- */
/* Collection card                                                             */
/* -------------------------------------------------------------------------- */

function collectionCard(collection, { compact = false } = {}) {
  const href = collection.comingSoon ? '/shop/?collection=' + collection.id : '/shop/?collection=' + collection.id;
  return `<a class="collection-card reveal ${compact ? 'collection-card--compact' : ''}" href="${attr(href)}">
    ${figure(collection.image, { ratio: compact ? '3/2' : '3/4', className: 'collection-card__media' })}
    <div class="collection-card__body">
      <p class="kicker">${esc(collection.kicker)}</p>
      <h3>${esc(collection.title)}</h3>
      <p>${esc(collection.description)}</p>
      <span class="link-arrow">${collection.comingSoon ? 'See what is coming' : 'Browse'}${icon('arrowRight')}</span>
    </div>
  </a>`;
}

/* -------------------------------------------------------------------------- */
/* Journal post card                                                           */
/* -------------------------------------------------------------------------- */

function postCard(post, { featured = false } = {}) {
  const url = `/journal/${post.slug}/`;
  return `<article class="card post-card reveal ${featured ? 'post-card--featured' : ''}">
    <a class="card__media-link" href="${attr(url)}" tabindex="-1" aria-hidden="true">
      ${figure(post.image, { ratio: featured ? '16/10' : '3/2', className: 'card__media' })}
    </a>
    <div class="card__body">
      <p class="card__meta"><span class="tag tag--soft">${esc(post.category)}</span>
        <time datetime="${attr(post.date)}">${formatDate(post.date)}</time>
        <span class="dot"></span>${post.readingTime} min read</p>
      <h3 class="card__title"><a href="${attr(url)}">${esc(post.title)}</a></h3>
      <p class="card__excerpt">${esc(post.excerpt)}</p>
      <span class="link-arrow">Read${icon('arrowRight')}</span>
    </div>
  </article>`;
}

/* -------------------------------------------------------------------------- */
/* Newsletter                                                                  */
/* -------------------------------------------------------------------------- */

function newsletter(site, { id = 'newsletter', variant = 'panel' } = {}) {
  const n = site.newsletter;
  return `<section class="newsletter newsletter--${variant}" id="${attr(id)}">
    <div class="wrap newsletter__inner">
      <div class="newsletter__copy">
        <p class="kicker">${esc(site.brand.tagline)}</p>
        <h2>${esc(n.heading)}</h2>
        <p class="lede">${esc(n.body)}</p>
      </div>
      <form class="form newsletter__form" data-newsletter novalidate
        data-endpoint="${attr(n.endpoint || '')}"
        data-fallback-email="${attr(site.contact.email)}">
        <div class="field">
          <label class="field__label" for="${attr(id)}-email">Email address</label>
          <div class="field__row">
            <input class="input" type="email" id="${attr(id)}-email" name="email" autocomplete="email"
              placeholder="you@example.com" required aria-describedby="${attr(id)}-error ${attr(id)}-help">
            <button class="btn btn--primary" type="submit"><span>${esc(n.cta)}</span>${icon('arrowRight', 'class="btn__icon"')}</button>
          </div>
          <p class="field__error" id="${attr(id)}-error" data-error hidden></p>
          <p class="field__help" id="${attr(id)}-help">No noise. Unsubscribe in one click.</p>
        </div>
        <p class="form__status" data-status role="status" aria-live="polite" hidden></p>
      </form>
    </div>
  </section>`;
}

/* -------------------------------------------------------------------------- */
/* Testimonials                                                                */
/* -------------------------------------------------------------------------- */

function testimonials(data) {
  return `<section class="testimonials section">
    <div class="wrap">
      ${sectionHead({ kicker: 'Testimonials', heading: esc(data.heading), body: esc(data.intro), align: 'center' })}
      <div class="testimonials__grid">
        ${data.items
          .map(
            (t) => `<figure class="testimonial reveal">
              ${icon('quote', 'class="testimonial__mark"')}
              <blockquote><p>${esc(t.quote)}</p></blockquote>
              <figcaption>
                <span class="testimonial__name">${esc(t.name)}</span>
                <span class="testimonial__context">${esc(t.context)}</span>
                ${t.placeholder ? `<span class="tag tag--example">Example layout</span>` : ''}
              </figcaption>
            </figure>`
          )
          .join('')}
      </div>
    </div>
  </section>`;
}

/* -------------------------------------------------------------------------- */
/* Digital delivery reassurance strip                                          */
/* -------------------------------------------------------------------------- */

function assurances(items) {
  return `<ul class="assurances">
    ${items
      .map(
        (a) => `<li class="assurance">
          <span class="assurance__icon">${icon(a.icon)}</span>
          <span><strong>${esc(a.title)}</strong><span>${esc(a.body)}</span></span>
        </li>`
      )
      .join('')}
  </ul>`;
}

module.exports = {
  button,
  sectionHead,
  breadcrumbs,
  figure,
  productCard,
  productBadges,
  collectionCard,
  postCard,
  newsletter,
  testimonials,
  assurances,
  monogram,
};
