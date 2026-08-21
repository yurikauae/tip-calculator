'use strict';

const { esc, attr } = require('../lib/html');
const { icon } = require('../lib/icons');
const { breadcrumbs } = require('../lib/components');

module.exports = function contact(ctx) {
  const { site } = ctx;
  const cf = site.contactForm;

  const main = `
  <div class="wrap">${breadcrumbs([{ label: 'Home', href: '/' }, { label: 'Contact' }])}</div>

  <section class="page-head">
    <div class="wrap page-head__inner">
      <p class="kicker">Contact</p>
      <h1>Talk to a person</h1>
      <p class="lede">
        Questions about a product, help with a download, a custom request or a collaboration —
        write to us and a real person answers. ${esc(site.contact.responseTime)}
      </p>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      <div class="contact-layout">
        <div>
          <h2>Send a message</h2>
          <form class="form" data-contact-form novalidate
            data-endpoint="${attr(cf.endpoint || '')}"
            data-fallback-email="${attr(site.contact.email)}">
            <div class="field">
              <label class="field__label" for="contact-name">Your name</label>
              <input class="input" type="text" id="contact-name" name="name" autocomplete="name"
                required data-label="Your name" aria-describedby="contact-name-error">
              <p class="field__error" id="contact-name-error" data-error hidden></p>
            </div>

            <div class="field">
              <label class="field__label" for="contact-email">Email address</label>
              <input class="input" type="email" id="contact-email" name="email" autocomplete="email"
                required data-label="Your email address" placeholder="you@example.com" aria-describedby="contact-email-error">
              <p class="field__error" id="contact-email-error" data-error hidden></p>
            </div>

            <div class="field">
              <label class="field__label" for="contact-subject">What is this about?</label>
              <select class="select" id="contact-subject" name="subject" required data-label="A subject"
                aria-describedby="contact-subject-error">
                <option value="">Choose one…</option>
                ${cf.subjects.map((s) => `<option value="${attr(s)}">${esc(s)}</option>`).join('')}
              </select>
              <p class="field__error" id="contact-subject-error" data-error hidden></p>
            </div>

            <div class="field">
              <label class="field__label" for="contact-order">Order number <span style="text-transform:none;letter-spacing:0">(if you have one)</span></label>
              <input class="input" type="text" id="contact-order" name="order" autocomplete="off">
            </div>

            <div class="field">
              <label class="field__label" for="contact-message">Your message</label>
              <textarea class="textarea" id="contact-message" name="message" required data-label="A message"
                data-minlength="12" aria-describedby="contact-message-error"></textarea>
              <p class="field__error" id="contact-message-error" data-error hidden></p>
            </div>

            <label class="checkbox">
              <input type="checkbox" name="consent" required data-label="Your consent">
              <span>I am happy for LYMIRA to reply to this message by email. See our
                <a href="/privacy/">Privacy Policy</a>.</span>
            </label>
            <p class="field__error" data-error hidden></p>

            <div class="btn-row">
              <button class="btn btn--primary" type="submit"><span>Send message</span>${icon('arrowRight', 'class="btn__icon"')}</button>
              <span class="field__help">${esc(site.contact.responseTime)}</span>
            </div>

            <p class="form__status" data-status role="status" aria-live="polite" hidden></p>
          </form>
        </div>

        <aside>
          <div class="contact-card">
            <h3>Direct</h3>
            <ul class="contact-list">
              <li>${icon('mail')}<span><strong>Email</strong><br><a href="mailto:${attr(site.contact.email)}">${esc(
    site.contact.email
  )}</a></span></li>
              <li>${icon('clock')}<span><strong>Hours</strong><br>${esc(site.contact.hours)}</span></li>
              <li>${icon('globe')}<span><strong>Based in</strong><br>${esc(site.contact.region)}</span></li>
              <li>${icon('shield')}<span><strong>Company</strong><br>${esc(site.brand.legalName)}</span></li>
            </ul>
          </div>

          <div class="contact-card">
            <h3>Faster answers</h3>
            <p>Many questions are already answered — downloads, refunds, licences and Canva editing.</p>
            <p><a class="link-arrow" href="/faq/">Search the FAQ${icon('arrowRight')}</a></p>
          </div>

          <div class="contact-card">
            <h3>Order help</h3>
            <p>If a download did not arrive, check your spam folder first, then email us from the address you
              ordered with and we will send your files manually — usually the same day.</p>
            <p><a class="link-arrow" href="/refund-policy/">Refund policy${icon('arrowRight')}</a></p>
          </div>

          <div class="contact-card">
            <h3>Wholesale, schools & press</h3>
            <p>Whole-school licences, bulk orders, collaborations and press enquiries are all welcome. Tell us
              what you need and we will answer honestly about whether we can help.</p>
          </div>
        </aside>
      </div>
    </div>
  </section>`;

  return {
    title: 'Contact LYMIRA',
    description: `Contact LYMIRA at ${site.contact.email} for product questions, download help, custom requests, school licences, collaborations and press. We reply within 1–2 business days.`,
    path: '/contact/',
    main,
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: 'Contact LYMIRA',
        url: site.site.url + '/contact/',
        mainEntity: {
          '@type': 'Organization',
          name: 'LYMIRA',
          email: site.contact.email,
          contactPoint: {
            '@type': 'ContactPoint',
            contactType: 'customer support',
            email: site.contact.email,
            availableLanguage: ['English'],
          },
        },
      },
    ],
  };
};
