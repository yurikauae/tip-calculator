/* ==========================================================================
   LYMIRA — cart store
   A tiny, dependency-free cart kept in the visitor's own browser.
   Nothing is sent anywhere until the visitor submits the checkout form.
   ========================================================================== */
(function (window, document) {
  'use strict';

  var CONFIG = window.LYMIRA_CONFIG || {};
  var KEY = 'lymira.cart.v1';
  var listeners = [];

  function read() {
    try {
      var raw = window.localStorage.getItem(KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.filter(valid) : [];
    } catch (err) {
      return [];
    }
  }

  function valid(line) {
    return line && typeof line.slug === 'string' && typeof line.qty === 'number' && line.qty > 0;
  }

  function write(lines) {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(lines));
    } catch (err) {
      /* storage disabled or full — the cart simply will not persist */
    }
    listeners.forEach(function (fn) {
      try { fn(lines); } catch (e) { /* never let one listener break the rest */ }
    });
    return lines;
  }

  function money(amount) {
    var currency = CONFIG.currency || { symbol: 'AED' };
    if (amount === null || amount === undefined || isNaN(Number(amount))) return '—';
    var n = Number(amount);
    var value = n % 1 === 0 ? String(n) : n.toFixed(2);
    return currency.symbol + ' ' + value;
  }

  var cart = {
    get: read,

    count: function () {
      return read().reduce(function (sum, line) { return sum + line.qty; }, 0);
    },

    subtotal: function () {
      return read().reduce(function (sum, line) {
        return sum + (Number(line.price) || 0) * line.qty;
      }, 0);
    },

    add: function (product, qty) {
      var quantity = Math.max(1, parseInt(qty, 10) || 1);
      var lines = read();
      var existing = null;
      for (var i = 0; i < lines.length; i++) {
        if (lines[i].slug === product.slug) { existing = lines[i]; break; }
      }
      if (existing) {
        existing.qty = Math.min(99, existing.qty + quantity);
      } else {
        lines.push({
          slug: product.slug,
          title: product.title,
          price: Number(product.price) || 0,
          type: product.type || 'digital',
          image: product.image || '',
          url: product.url || '/shop/' + product.slug + '/',
          qty: quantity
        });
      }
      write(lines);
      return lines;
    },

    setQty: function (slug, qty) {
      var quantity = parseInt(qty, 10);
      if (isNaN(quantity) || quantity < 1) return cart.remove(slug);
      var lines = read().map(function (line) {
        if (line.slug === slug) line.qty = Math.min(99, quantity);
        return line;
      });
      return write(lines);
    },

    remove: function (slug) {
      return write(read().filter(function (line) { return line.slug !== slug; }));
    },

    clear: function () { return write([]); },

    subscribe: function (fn) {
      listeners.push(fn);
      return function () {
        listeners = listeners.filter(function (l) { return l !== fn; });
      };
    }
  };

  /* Keep tabs in sync. */
  window.addEventListener('storage', function (event) {
    if (event.key === KEY) {
      var lines = read();
      listeners.forEach(function (fn) { fn(lines); });
    }
  });

  window.LYMIRA = window.LYMIRA || {};
  window.LYMIRA.cart = cart;
  window.LYMIRA.money = money;
  window.LYMIRA.config = CONFIG;
})(window, document);
