'use strict';

const { esc, attr } = require('../lib/html');
const { icon } = require('../lib/icons');
const { breadcrumbs, button, assurances } = require('../lib/components');

/* ------------------------------------------------------------------ cart */
function cartPage(ctx) {
  const { site } = ctx;

  const main = `
  <div class="wrap">${breadcrumbs([{ label: 'Home', href: '/' }, { label: 'Cart' }])}</div>

  <section class="section section--tight">
    <div class="wrap" data-cart-root>
      <h1>Your cart</h1>

      <div class="empty-state" data-cart-empty hidden>
        ${icon('cart')}
        <h2>Nothing here yet</h2>
        <p class="lede" style="max-width:32rem;margin-inline:auto">
          Your cart is empty. Everything in the shop is delivered instantly, so you can add something and be
          reading it in minutes.
        </p>
        <div class="btn-row" style="justify-content:center;margin-top:1.5rem">
          ${button({ href: '/shop/', label: 'Browse the shop', variant: 'primary', icon: 'arrowRight' })}
        </div>
      </div>

      <div class="cart-layout" data-cart-filled hidden>
        <div>
          <p class="shop-count" data-cart-items>0 items</p>
          <ul class="cart-lines" data-cart-lines></ul>
          <p style="margin-top:1.5rem">
            <a class="link-arrow" href="/shop/">${icon('arrowLeft')}Continue shopping</a>
          </p>
        </div>

        <aside class="summary">
          <h2 style="font-size:1.4rem">Summary</h2>
          <div class="summary__row"><span>Subtotal</span><span data-cart-subtotal>—</span></div>
          <div class="summary__row"><span>Delivery</span><span>Free — digital download</span></div>
          <div class="summary__row summary__row--total"><span>Total</span><span data-cart-subtotal>—</span></div>
          <div class="btn-row" style="margin-top:1.5rem">
            ${button({ href: '/checkout/', label: 'Continue to checkout', variant: 'primary', icon: 'arrowRight', attrs: 'style="width:100%"' })}
          </div>
          <p class="field__help" style="margin-top:1rem">${esc(site.currency.note)}</p>
          <p class="field__help">
            Digital products are files, not parcels — see the
            <a href="/refund-policy/">refund policy</a> before you buy.
          </p>
        </aside>
      </div>
    </div>
  </section>

  <section class="section section--tight section--ivory2">
    <div class="wrap">
      ${assurances([
        { icon: 'download', title: 'Instant delivery', body: 'Links appear on confirmation and by email.' },
        { icon: 'shield', title: 'Secure payment', body: 'Handled by our provider. We never see your card.' },
        { icon: 'file', title: 'Faulty file? Fixed', body: 'Repaired or refunded, every time.' },
        { icon: 'mail', title: 'Human support', body: `${site.contact.email}` },
      ])}
    </div>
  </section>`;

  return {
    title: 'Your cart',
    description: 'Review the LYMIRA digital products in your cart before checkout. Digital downloads are delivered instantly with free worldwide delivery.',
    path: '/cart/',
    noindex: true,
    showNewsletter: false,
    main,
  };
}

/* -------------------------------------------------------------- checkout */
function checkoutPage(ctx) {
  const { site } = ctx;
  const c = site.checkout;

  const pendingNotice = `
    <div class="notice">
      <p class="notice__badge">${icon('clock')}Checkout opening soon</p>
      <h2>${esc(c.pendingHeading)}</h2>
      <p>${esc(c.pendingBody)}</p>
      <p style="margin-bottom:0"><strong>${esc(c.reserveNote)}</strong></p>
    </div>`;

  const main = `
  <div class="wrap">${breadcrumbs([
    { label: 'Home', href: '/' },
    { label: 'Cart', href: '/cart/' },
    { label: 'Checkout' },
  ])}</div>

  <section class="section section--tight">
    <div class="wrap" data-checkout>
      <h1>${c.enabled ? 'Checkout' : 'Reserve your basket'}</h1>

      <div class="empty-state" data-checkout-empty hidden>
        ${icon('cart')}
        <h2>There is nothing to check out</h2>
        <p class="lede">Add something from the shop and come back.</p>
        <div class="btn-row" style="justify-content:center;margin-top:1.5rem">
          ${button({ href: '/shop/', label: 'Browse the shop', variant: 'primary', icon: 'arrowRight' })}
        </div>
      </div>

      <div class="checkout-layout" data-checkout-form-wrap hidden>
        <div>
          ${c.enabled ? '' : pendingNotice}

          <h2 style="font-size:1.5rem">${c.enabled ? 'Your details' : 'Where should we send your payment link?'}</h2>
          <form class="form" data-checkout-form novalidate
            data-endpoint="${attr(site.contactForm.endpoint || '')}"
            data-fallback-email="${attr(site.contact.email)}">
            <div class="field">
              <label class="field__label" for="checkout-name">Your name</label>
              <input class="input" type="text" id="checkout-name" name="name" autocomplete="name" required
                data-label="Your name" aria-describedby="checkout-name-error">
              <p class="field__error" id="checkout-name-error" data-error hidden></p>
            </div>
            <div class="field">
              <label class="field__label" for="checkout-email">Email address</label>
              <input class="input" type="email" id="checkout-email" name="email" autocomplete="email" required
                data-label="Your email address" placeholder="you@example.com" aria-describedby="checkout-email-error">
              <p class="field__error" id="checkout-email-error" data-error hidden></p>
              <p class="field__help">Digital downloads are delivered to this address.</p>
            </div>
            <div class="field">
              <label class="field__label" for="checkout-notes">Anything we should know? <span style="text-transform:none;letter-spacing:0">(optional)</span></label>
              <textarea class="textarea" id="checkout-notes" name="notes" style="min-height:6.5rem"></textarea>
            </div>
            <input type="hidden" name="basket" data-basket-field value="">
            <label class="checkbox">
              <input type="checkbox" name="consent" required data-label="Your consent">
              <span>I have read the <a href="/refund-policy/">Refund &amp; Digital Products Policy</a> and understand
                that digital products are files, not physical items.</span>
            </label>
            <p class="field__error" data-error hidden></p>

            <div class="btn-row">
              <button class="btn btn--primary" type="submit">
                <span>${c.enabled ? 'Continue to payment' : 'Reserve my basket'}</span>${icon('arrowRight', 'class="btn__icon"')}
              </button>
              <a class="link-arrow" href="/cart/">${icon('arrowLeft')}Back to cart</a>
            </div>
            <p class="form__status" data-status role="status" aria-live="polite" hidden></p>
          </form>
        </div>

        <aside class="summary">
          <h2 style="font-size:1.4rem">Your basket</h2>
          <p class="shop-count" data-checkout-count>0 items</p>
          <ul class="mini-lines" data-checkout-lines></ul>
          <div class="summary__row"><span>Subtotal</span><span data-checkout-subtotal>—</span></div>
          <div class="summary__row"><span>Delivery</span><span>Free — digital download</span></div>
          <div class="summary__row summary__row--total"><span>Total</span><span data-checkout-subtotal>—</span></div>
          <p class="field__help" style="margin-top:1rem">${esc(site.currency.note)}</p>
          <p class="field__help">${esc(c.reserveNote)}</p>
        </aside>
      </div>
    </div>
  </section>`;

  return {
    title: c.enabled ? 'Checkout' : 'Reserve your basket',
    description:
      'Complete your LYMIRA order. Digital products are delivered instantly by email. While card checkout is being finalised you can reserve your basket at launch pricing.',
    path: '/checkout/',
    noindex: true,
    showNewsletter: false,
    main,
    bodyEnd: '<script src="/assets/js/checkout.js" defer></script>',
  };
}

/* ------------------------------------------------------------------- 404 */
function notFoundPage(ctx) {
  const { site } = ctx;
  const main = `
  <section class="section">
    <div class="wrap text-center">
      <p class="kicker">404</p>
      <h1>This page has wandered off</h1>
      <p class="lede" style="max-width:34rem;margin-inline:auto">
        The link may be old, or the page may have moved. Everything else is still here.
      </p>
      <div class="btn-row" style="justify-content:center;margin-top:2rem">
        ${button({ href: '/', label: 'Home', variant: 'primary' })}
        ${button({ href: '/shop/', label: 'Shop', variant: 'ghost' })}
        ${button({ href: '/journal/', label: 'Journal', variant: 'ghost' })}
        ${button({ href: '/contact/', label: 'Contact', variant: 'ghost' })}
      </div>
      <p style="margin-top:2.5rem">
        Or write to <a href="mailto:${attr(site.contact.email)}">${esc(site.contact.email)}</a> and we will point you the right way.
      </p>
    </div>
  </section>`;

  return {
    title: 'Page not found',
    description: 'The page you were looking for could not be found. Browse the LYMIRA shop, journal or contact us instead.',
    path: '/404.html',
    noindex: true,
    showNewsletter: false,
    main,
  };
}

module.exports = { cartPage, checkoutPage, notFoundPage };
