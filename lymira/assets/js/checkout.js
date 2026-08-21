/* ==========================================================================
   LYMIRA — checkout
   --------------------------------------------------------------------------
   The site ships launch-safe: while no payment provider is connected, the
   checkout collects a reservation instead of pretending to take a payment.

   TO CONNECT A PAYMENT PROVIDER
   1. In content/site.js set:  checkout: { enabled: true, provider: 'stripe' }
   2. Implement `startPayment` below for that provider. It receives:
        { lines, subtotal, currency, customer }
      and should redirect the customer to the provider's hosted checkout.
      A serverless endpoint that creates the session is the usual shape:

        var response = await fetch('/api/create-checkout-session', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(order)
        });
        var data = await response.json();
        window.location.href = data.url;

   3. Rebuild. Nothing else on the site needs to change.
   ========================================================================== */
(function (window, document) {
  'use strict';

  var root = document.querySelector('[data-checkout]');
  if (!root) return;

  var ui = (window.LYMIRA && window.LYMIRA.ui) || {};
  var cart = window.LYMIRA && window.LYMIRA.cart;
  var money = (window.LYMIRA && window.LYMIRA.money) || function (n) { return 'AED ' + n; };
  var CONFIG = window.LYMIRA_CONFIG || {};
  var checkoutConfig = CONFIG.checkout || {};
  if (!cart) return;

  var linesEl = root.querySelector('[data-checkout-lines]');
  var subtotalEls = Array.prototype.slice.call(root.querySelectorAll('[data-checkout-subtotal]'));
  var countEl = root.querySelector('[data-checkout-count]');
  var emptyEl = root.querySelector('[data-checkout-empty]');
  var formWrap = root.querySelector('[data-checkout-form-wrap]');
  var form = root.querySelector('[data-checkout-form]');
  var basketField = root.querySelector('[data-basket-field]');

  function render() {
    var lines = cart.get();
    if (linesEl) {
      linesEl.innerHTML = '';
      lines.forEach(function (line) {
        var li = document.createElement('li');
        li.className = 'mini-line';
        li.innerHTML =
          (line.image ? '<img src="' + line.image + '" alt="">' : '') +
          '<span class="mini-line__name"></span>' +
          '<span class="mini-line__qty"></span>' +
          '<span class="mini-line__price"></span>';
        li.querySelector('.mini-line__name').textContent = line.title;
        li.querySelector('.mini-line__qty').textContent = '×' + line.qty;
        li.querySelector('.mini-line__price').textContent = money(line.price * line.qty);
        linesEl.appendChild(li);
      });
    }
    subtotalEls.forEach(function (el) { el.textContent = money(cart.subtotal()); });
    if (countEl) {
      var count = cart.count();
      countEl.textContent = count + (count === 1 ? ' item' : ' items');
    }
    var isEmpty = cart.get().length === 0;
    if (emptyEl) emptyEl.hidden = !isEmpty;
    if (formWrap) formWrap.hidden = isEmpty;
    if (basketField) basketField.value = summariseBasket();
  }

  function summariseBasket() {
    var lines = cart.get();
    if (!lines.length) return '';
    return lines
      .map(function (line) {
        return '- ' + line.title + ' × ' + line.qty + ' (' + money(line.price * line.qty) + ')';
      })
      .join('\n') + '\nSubtotal: ' + money(cart.subtotal());
  }

  render();
  cart.subscribe(render);

  /* ------------------------------------------------------ payment hookup */
  function startPayment(order) {
    /* Replace this body with your provider's flow. See the header comment. */
    switch (checkoutConfig.provider) {
      case 'stripe':
      case 'paypal':
      case 'tabby':
      case 'network':
      default:
        return Promise.reject(
          new Error(
            'No payment integration is implemented yet for provider "' +
              (checkoutConfig.provider || 'none') +
              '". See assets/js/checkout.js.'
          )
        );
    }
  }

  /* ------------------------------------------------------------ submit */
  if (!form) return;

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (ui.validate && !ui.validate(form)) return;
    if (!cart.get().length) return;

    var data = {};
    Array.prototype.forEach.call(form.querySelectorAll('input, textarea, select'), function (input) {
      if (!input.name) return;
      data[input.name] = input.type === 'checkbox' ? input.checked : input.value.trim();
    });

    var order = {
      lines: cart.get(),
      subtotal: cart.subtotal(),
      currency: (CONFIG.currency && CONFIG.currency.code) || 'AED',
      customer: { name: data.name, email: data.email, notes: data.notes || '' }
    };

    /* Live payments, when a provider is connected. */
    if (checkoutConfig.enabled) {
      startPayment(order).catch(function (error) {
        if (window.console && window.console.warn) window.console.warn(error);
        reserve(order, data, 'We could not open the payment window just then.');
      });
      return;
    }

    /* Launch-safe reservation flow. */
    reserve(order, data);
  });

  function reserve(order, data, prefix) {
    var endpoint = form.getAttribute('data-endpoint');
    var fallbackEmail = form.getAttribute('data-fallback-email');
    var success = function () {
      if (ui.setStatus) {
        ui.setStatus(
          form,
          'success',
          'Your basket is reserved. We will confirm your total and send a secure payment link to <strong>' +
            escapeHtml(data.email) +
            '</strong> as soon as checkout opens. Nothing has been charged.'
        );
      }
      form.reset();
      if (basketField) basketField.value = summariseBasket();
    };
    var fallback = function (reason) {
      var body =
        'Name: ' + (data.name || '') + '\n' +
        'Email: ' + (data.email || '') + '\n\n' +
        'I would like to reserve this basket:\n' + summariseBasket() +
        (data.notes ? '\n\nNotes: ' + data.notes : '');
      var link = ui.mailtoLink
        ? ui.mailtoLink(fallbackEmail, 'LYMIRA basket reservation', body)
        : 'mailto:' + fallbackEmail;
      if (ui.setStatus) {
        ui.setStatus(
          form,
          'info',
          ((prefix || reason) ? ((prefix || reason) + ' ') : '') +
            'Your reservation is ready to send from your own email app — <a href="' +
            link +
            '">open it here</a>, or write to <a href="mailto:' +
            fallbackEmail +
            '">' + fallbackEmail + '</a>. Your basket stays saved in this browser.'
        );
      }
      window.location.href = link;
    };

    if (ui.submitForm) {
      ui.submitForm(form, endpoint, { type: 'reservation', order: order, customer: data }, success, fallback);
    } else {
      fallback();
    }
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
})(window, document);
