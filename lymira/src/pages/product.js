'use strict';

const { esc, attr, money, truncate, slugify } = require('../lib/html');
const { icon } = require('../lib/icons');
const { breadcrumbs, productBadges, productCard, sectionHead, button } = require('../lib/components');

module.exports = function product(p, ctx) {
  const { site, collections, products, currency } = ctx;
  const collection = collections.find((c) => c.id === p.collection);
  const available = p.status === 'available';
  const url = `/shop/${p.slug}/`;
  const images = p.images && p.images.length ? p.images : [];
  const payload = attr(
    JSON.stringify({
      slug: p.slug,
      title: p.title,
      price: p.price,
      type: p.type,
      image: images[0] ? images[0].src : '',
      url,
    })
  );

  const related = products
    .filter((item) => item.slug !== p.slug && item.collection === p.collection)
    .concat(products.filter((item) => item.slug !== p.slug && item.collection !== p.collection))
    .slice(0, 3);

  const gallery = `
    <div class="product__gallery" data-gallery>
      <div data-gallery-main>
        <div class="media" style="--ratio:4/5">
          <img src="${attr(images[0] ? images[0].src : '')}" alt="${attr(images[0] ? images[0].alt : p.title)}"
            fetchpriority="high" decoding="async">
        </div>
      </div>
      ${
        images.length > 1
          ? `<div class="product__thumbs">
              ${images
                .map(
                  (img, i) => `<button class="product__thumb" type="button" data-gallery-thumb
                    aria-current="${i === 0 ? 'true' : 'false'}" aria-label="Show image ${i + 1}: ${attr(img.alt)}">
                    <span class="media" style="--ratio:4/5"><img src="${attr(img.src)}" alt="${attr(img.alt)}" loading="lazy"></span>
                  </button>`
                )
                .join('')}
            </div>`
          : ''
      }
    </div>`;

  const buyBox = available
    ? `<div class="product__buy">
        <div class="product__buy-row">
          <div class="qty" data-qty>
            <button type="button" data-step="down" aria-label="Decrease quantity">${icon('minus')}</button>
            <label class="sr-only" for="qty-${attr(p.slug)}">Quantity</label>
            <input id="qty-${attr(p.slug)}" type="number" min="1" max="99" step="1" value="1">
            <button type="button" data-step="up" aria-label="Increase quantity">${icon('plus')}</button>
          </div>
          <button class="btn btn--primary" type="button" data-add-to-cart
            data-product-json="${payload}" data-qty-from="#qty-${attr(p.slug)}">
            <span>Add to cart</span>${icon('cart', 'class="btn__icon"')}
          </button>
        </div>
        ${
          p.type === 'digital'
            ? `<p class="product__notice">${icon('download', 'style="display:inline;width:1rem;height:1rem;vertical-align:-2px"')}
                This is a digital download. No physical item will be shipped.</p>`
            : `<p class="product__notice">A physical item, shipped to you once released.</p>`
        }
        <p class="product__notice">${esc(site.currency.note)}</p>
      </div>`
    : `<div class="product__buy">
        <p class="notice__badge">${icon('clock')}Coming soon</p>
        <p style="margin:0 0 1rem">
          This product is still in development, so it cannot be bought yet.
          Join the list and we will write to you on the day it opens.
        </p>
        <div class="product__buy-row">
          ${button({ href: '#newsletter', label: 'Notify me at launch', variant: 'primary', icon: 'arrowRight' })}
        </div>
      </div>`;

  const main = `
  <div class="wrap">${breadcrumbs([
    { label: 'Home', href: '/' },
    { label: 'Shop', href: '/shop/' },
    ...(collection ? [{ label: collection.title, href: `/shop/?collection=${collection.id}` }] : []),
    { label: p.title },
  ])}</div>

  <section class="section section--tight">
    <div class="wrap">
      <div class="product">
        ${gallery}
        <div class="product__info">
          ${collection ? `<p class="kicker">${esc(collection.title)}</p>` : ''}
          <h1 class="product__title">${esc(p.title)}</h1>
          <p class="lede">${esc(p.excerpt)}</p>
          <div class="product__tags">${productBadges(p)}</div>
          <div class="product__price">
            <span class="price__now">${money(p.price, currency)}</span>
            ${p.compareAt ? `<s class="price__was">${money(p.compareAt, currency)}</s>` : ''}
          </div>
          ${buyBox}

          <div class="prose">
            ${p.description.map((para) => `<p>${esc(para)}</p>`).join('')}
          </div>

          ${
            p.features && p.features.length
              ? `<h2 style="font-size:1.35rem;margin-top:2.5rem">Why it works</h2>
                <ul class="feature-list">
                  ${p.features
                    .map(
                      (f) => `<li>${icon('check')}<span><strong>${esc(f.title)}</strong><span>${esc(f.body)}</span></span></li>`
                    )
                    .join('')}
                </ul>`
              : ''
          }

          <div class="accordion" data-accordion style="margin-top:2.5rem">
            ${
              p.includes && p.includes.length
                ? accordionItem(`inc-${p.slug}`, 'What is included', `<ul class="prose-list">${p.includes
                    .map((i) => `<li>${esc(i)}</li>`)
                    .join('')}</ul>`, true)
                : ''
            }
            ${
              p.specs && p.specs.length
                ? accordionItem(
                    `spec-${p.slug}`,
                    'Specifications',
                    `<table class="spec-table"><tbody>${p.specs
                      .map((s) => `<tr><th scope="row">${esc(s.label)}</th><td>${esc(s.value)}</td></tr>`)
                      .join('')}</tbody></table>`
                  )
                : ''
            }
            ${accordionItem(
              `deliv-${p.slug}`,
              p.type === 'digital' ? 'Delivery & downloads' : 'Delivery',
              p.type === 'digital'
                ? `<p>Your download link appears on the confirmation screen and is emailed to you within minutes.
                   Links stay active for 12 months and can be used more than once. Nothing is posted to you —
                   this is a digital product.</p>
                   <p>If a file will not open or a page is missing, email
                   <a href="mailto:${attr(site.contact.email)}">${esc(site.contact.email)}</a> and we will fix it or refund you.</p>`
                : `<p>Shipping options, timings and costs will be confirmed when this product is released.
                   Physical items are shipped, not downloaded.</p>`
            )}
            ${accordionItem(
              `ref-${p.slug}`,
              'Refunds & licence',
              `<p>Digital products are generally non-refundable once downloaded, because they cannot be returned.
                We refund or replace faulty, incorrect or materially misdescribed files — see the
                <a href="/refund-policy/">Refund and Digital Products Policy</a>.</p>
              <p>Your licence covers personal use as stated in Specifications. Reselling or redistributing the files
                is not permitted; commercial and school licences are available on request.</p>`
            )}
            ${
              p.faqs && p.faqs.length
                ? p.faqs
                    .map((f, i) => accordionItem(`faq-${p.slug}-${i}`, f.q, `<p>${esc(f.a)}</p>`))
                    .join('')
                : ''
            }
          </div>

          ${
            p.note
              ? `<aside class="prose-note" style="margin-top:2rem"><p>${esc(p.note)}</p></aside>`
              : ''
          }
          ${
            p.example
              ? `<p class="product__notice" style="margin-top:1.5rem">
                  <span class="tag tag--example">Example product</span>
                  Shown as an example of LYMIRA’s direction while our first collection is finalised.
                  Details and pricing may change before release.
                </p>`
              : ''
          }
        </div>
      </div>
    </div>
  </section>

  <section class="section section--ivory2">
    <div class="wrap">
      ${sectionHead({ kicker: 'You may also like', heading: 'More from LYMIRA', link: { href: '/shop/', label: 'Browse the shop' } })}
      <div class="grid grid--3">${related.map((r) => productCard(r, ctx)).join('')}</div>
    </div>
  </section>`;

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: p.title,
      description: truncate(p.excerpt, 300),
      sku: p.slug,
      brand: { '@type': 'Brand', name: 'LYMIRA' },
      category: collection ? collection.title : undefined,
      image: images.map((img) => site.site.url + img.src),
      offers: {
        '@type': 'Offer',
        url: site.site.url + url,
        priceCurrency: currency.code,
        price: p.price == null ? undefined : p.price,
        availability: available
          ? 'https://schema.org/InStock'
          : 'https://schema.org/PreOrder',
        itemCondition: 'https://schema.org/NewCondition',
        seller: { '@type': 'Organization', name: site.brand.legalName },
      },
      ...(p.type === 'digital' ? { isDigital: true } : {}),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: site.site.url + '/' },
        { '@type': 'ListItem', position: 2, name: 'Shop', item: site.site.url + '/shop/' },
        { '@type': 'ListItem', position: 3, name: p.title, item: site.site.url + url },
      ],
    },
  ];

  return {
    title: p.title,
    description: truncate(`${p.excerpt} ${p.type === 'digital' ? 'An instant digital download from LYMIRA.' : ''}`),
    path: url,
    ogImage: images[0] ? images[0].src : undefined,
    ogType: 'product',
    main,
    structuredData,
  };
};

function accordionItem(id, title, body, open = false) {
  return `<div class="accordion__item">
    <h3 style="margin:0">
      <button class="accordion__trigger" type="button" aria-expanded="${open ? 'true' : 'false'}" aria-controls="panel-${attr(
    slugify(id)
  )}">
        <span>${esc(title)}</span>${icon('chevronDown')}
      </button>
    </h3>
    <div class="accordion__panel" id="panel-${attr(slugify(id))}"${open ? '' : ' hidden'}>
      <div>${body}</div>
    </div>
  </div>`;
}
