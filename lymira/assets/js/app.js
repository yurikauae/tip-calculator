/* ==========================================================================
   LYMIRA — interface behaviour
   Progressive enhancement only: every page works as HTML before this runs.
   ========================================================================== */
(function (window, document) {
  'use strict';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var CONFIG = window.LYMIRA_CONFIG || {};
  var cart = (window.LYMIRA && window.LYMIRA.cart) || null;
  var money = (window.LYMIRA && window.LYMIRA.money) || function (n) { return 'AED ' + n; };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------------- toast */
  var toastEl = $('[data-toast]');
  var toastTimer;
  function toast(message, linkHref, linkLabel) {
    if (!toastEl) return;
    toastEl.innerHTML = '';
    var text = document.createElement('span');
    text.textContent = message;
    toastEl.appendChild(text);
    if (linkHref) {
      var link = document.createElement('a');
      link.href = linkHref;
      link.textContent = linkLabel || 'View';
      toastEl.appendChild(link);
    }
    toastEl.hidden = false;
    window.requestAnimationFrame(function () { toastEl.classList.add('is-visible'); });
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toastEl.classList.remove('is-visible');
      window.setTimeout(function () { toastEl.hidden = true; }, 350);
    }, 4200);
  }

  /* --------------------------------------------------------------- header */
  var header = $('[data-header]');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-stuck', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* --------------------------------------------------- announcement bar */
  var announceMsgs = $$('[data-announce-msg]');
  if (announceMsgs.length > 1 && !reduceMotion) {
    var current = 0;
    window.setInterval(function () {
      announceMsgs[current].classList.remove('is-active');
      current = (current + 1) % announceMsgs.length;
      announceMsgs[current].classList.add('is-active');
    }, 5200);
  }

  /* ------------------------------------------------------------ mega menu */
  var megaTrigger = $('[data-mega-trigger]');
  var mega = $('[data-mega]');
  if (megaTrigger && mega) {
    var megaItem = megaTrigger.closest('.nav-list__item');
    var megaTimer;
    var openMega = function () {
      window.clearTimeout(megaTimer);
      mega.hidden = false;
      megaItem.classList.add('is-open');
      megaTrigger.setAttribute('aria-expanded', 'true');
    };
    var closeMega = function (immediate) {
      window.clearTimeout(megaTimer);
      megaTimer = window.setTimeout(function () {
        mega.hidden = true;
        megaItem.classList.remove('is-open');
        megaTrigger.setAttribute('aria-expanded', 'false');
      }, immediate ? 0 : 140);
    };
    megaItem.addEventListener('mouseenter', openMega);
    megaItem.addEventListener('mouseleave', function () { closeMega(); });
    mega.addEventListener('mouseenter', openMega);
    mega.addEventListener('mouseleave', function () { closeMega(); });
    megaTrigger.addEventListener('focus', openMega);
    mega.addEventListener('focusout', function (event) {
      if (!mega.contains(event.relatedTarget) && event.relatedTarget !== megaTrigger) closeMega(true);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !mega.hidden) { closeMega(true); megaTrigger.focus(); }
    });
  }

  /* --------------------------------------------------------- search panel */
  var searchToggle = $('[data-search-toggle]');
  var searchPanel = $('[data-search-panel]');
  if (searchToggle && searchPanel) {
    var setSearch = function (open) {
      searchPanel.hidden = !open;
      searchToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) { var input = $('#site-search-input'); if (input) input.focus(); }
    };
    searchToggle.addEventListener('click', function () { setSearch(searchPanel.hidden); });
    var searchClose = $('[data-search-close]');
    if (searchClose) searchClose.addEventListener('click', function () { setSearch(false); searchToggle.focus(); });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !searchPanel.hidden) { setSearch(false); searchToggle.focus(); }
    });
  }

  /* -------------------------------------------------------- mobile drawer */
  var menuToggle = $('[data-menu-toggle]');
  var drawer = $('[data-drawer]');
  var scrim = $('[data-scrim]');
  if (menuToggle && drawer && scrim) {
    var lastFocus = null;
    var setDrawer = function (open) {
      if (open) {
        lastFocus = document.activeElement;
        drawer.hidden = false; scrim.hidden = false;
        window.requestAnimationFrame(function () {
          drawer.classList.add('is-open'); scrim.classList.add('is-open');
        });
        document.body.classList.add('is-locked');
        menuToggle.setAttribute('aria-expanded', 'true');
        menuToggle.setAttribute('aria-label', 'Close menu');
        var first = drawer.querySelector('a, button');
        if (first) first.focus();
      } else {
        drawer.classList.remove('is-open'); scrim.classList.remove('is-open');
        document.body.classList.remove('is-locked');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open menu');
        window.setTimeout(function () { drawer.hidden = true; scrim.hidden = true; }, 400);
        if (lastFocus) lastFocus.focus();
      }
    };
    menuToggle.addEventListener('click', function () {
      setDrawer(menuToggle.getAttribute('aria-expanded') !== 'true');
    });
    scrim.addEventListener('click', function () { setDrawer(false); });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') setDrawer(false);
      if (event.key === 'Tab' && menuToggle.getAttribute('aria-expanded') === 'true') {
        var focusables = $$('a[href], button:not([disabled]), input', drawer);
        if (!focusables.length) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    });
    $$('a', drawer).forEach(function (link) {
      link.addEventListener('click', function () { setDrawer(false); });
    });
  }

  /* --------------------------------------------------------------- reveal */
  var revealables = $$('.reveal');
  if (revealables.length) {
    if (reduceMotion || !('IntersectionObserver' in window)) {
      revealables.forEach(function (el) { el.classList.add('is-in'); });
    } else {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      revealables.forEach(function (el) { observer.observe(el); });
    }
  }

  /* ----------------------------------------------------------- cart badge */
  function renderBadge() {
    if (!cart) return;
    var count = cart.count();
    $$('[data-cart-count]').forEach(function (el) {
      el.textContent = String(count);
      el.hidden = count === 0;
    });
  }
  if (cart) { renderBadge(); cart.subscribe(renderBadge); }

  /* --------------------------------------------------------- add to cart */
  document.addEventListener('click', function (event) {
    var btn = event.target.closest('[data-add-to-cart]');
    if (!btn || !cart) return;
    event.preventDefault();
    var data;
    try { data = JSON.parse(btn.getAttribute('data-product-json')); } catch (err) { return; }
    var qtyInput = btn.getAttribute('data-qty-from') ? $(btn.getAttribute('data-qty-from')) : null;
    var qty = qtyInput ? parseInt(qtyInput.value, 10) || 1 : 1;
    cart.add(data, qty);
    toast(data.title + ' added to your cart.', '/cart/', 'View cart');
  });

  /* --------------------------------------------------- product page: qty */
  $$('[data-qty]').forEach(function (widget) {
    var input = $('input', widget);
    var clamp = function (value) { return Math.min(99, Math.max(1, parseInt(value, 10) || 1)); };
    $$('button', widget).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var step = btn.getAttribute('data-step') === 'down' ? -1 : 1;
        input.value = clamp(Number(input.value) + step);
      });
    });
    input.addEventListener('change', function () { input.value = clamp(input.value); });
  });

  /* ----------------------------------------------- product page: gallery */
  var gallery = $('[data-gallery]');
  if (gallery) {
    var main = $('[data-gallery-main] img', gallery);
    $$('[data-gallery-thumb]', gallery).forEach(function (thumb) {
      thumb.addEventListener('click', function () {
        var img = $('img', thumb);
        if (!main || !img) return;
        main.src = img.src;
        main.alt = img.alt;
        $$('[data-gallery-thumb]', gallery).forEach(function (t) { t.setAttribute('aria-current', 'false'); });
        thumb.setAttribute('aria-current', 'true');
      });
    });
  }

  /* ------------------------------------------------------------ accordion */
  $$('[data-accordion]').forEach(function (root) {
    $$('.accordion__trigger', root).forEach(function (trigger) {
      var panel = document.getElementById(trigger.getAttribute('aria-controls'));
      if (!panel) return;
      var setOpen = function (open) {
        trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
        panel.hidden = !open;
      };
      setOpen(trigger.getAttribute('aria-expanded') === 'true');
      trigger.addEventListener('click', function () {
        setOpen(trigger.getAttribute('aria-expanded') !== 'true');
      });
    });
  });

  /* ------------------------------------------------------------ faq search */
  var faqSearch = $('[data-faq-search]');
  if (faqSearch) {
    var faqCount = $('[data-faq-count]');
    var faqEmpty = $('[data-faq-empty]');
    var filterFaq = function () {
      var term = faqSearch.value.trim().toLowerCase();
      var shown = 0;
      $$('[data-faq-group]').forEach(function (group) {
        var visibleInGroup = 0;
        $$('[data-faq-item]', group).forEach(function (item) {
          var haystack = (item.getAttribute('data-search') || '').toLowerCase();
          var match = !term || haystack.indexOf(term) !== -1;
          item.hidden = !match;
          if (match) { visibleInGroup++; shown++; }
          var trigger = $('.accordion__trigger', item);
          var panel = trigger ? document.getElementById(trigger.getAttribute('aria-controls')) : null;
          if (term && match) {
            /* open every match so the answer is visible without another click */
            trigger.setAttribute('aria-expanded', 'true');
            if (panel) panel.hidden = false;
          } else if (!term) {
            /* clearing the search returns the list to its collapsed state */
            trigger.setAttribute('aria-expanded', 'false');
            if (panel) panel.hidden = true;
          }
        });
        group.hidden = visibleInGroup === 0;
      });
      if (faqCount) {
        faqCount.textContent = term
          ? shown + (shown === 1 ? ' answer matches' : ' answers match') + ' “' + faqSearch.value.trim() + '”'
          : '';
      }
      if (faqEmpty) faqEmpty.hidden = shown !== 0;
    };
    faqSearch.addEventListener('input', filterFaq);
    var faqForm = faqSearch.closest('form');
    if (faqForm) faqForm.addEventListener('submit', function (e) { e.preventDefault(); filterFaq(); });
  }

  /* ----------------------------------------------------------- shop page */
  var shopGrid = $('[data-product-grid]');
  if (shopGrid) {
    var state = { collection: 'all', type: 'all', availability: 'all', q: '', sort: 'featured' };
    var cards = $$('[data-product]', shopGrid);
    var order = cards.map(function (card, i) { return { card: card, index: i }; });
    var shopSearch = $('[data-shop-search]');
    var sortSelect = $('[data-sort]');
    var countEl = $('[data-shop-count]');
    var emptyEl = $('[data-shop-empty]');
    var chipRow = $('[data-active-filters]');

    var params = new URLSearchParams(window.location.search);
    if (params.get('collection')) state.collection = params.get('collection');
    if (params.get('type')) state.type = params.get('type');
    if (params.get('q')) state.q = params.get('q');
    if (params.get('sort')) state.sort = params.get('sort');
    if (shopSearch && state.q) shopSearch.value = state.q;
    if (sortSelect && state.sort) sortSelect.value = state.sort;

    var matches = function (card) {
      if (state.collection !== 'all' && card.getAttribute('data-collection') !== state.collection) return false;
      if (state.type !== 'all' && card.getAttribute('data-type') !== state.type) return false;
      if (state.availability === 'available' && card.getAttribute('data-status') !== 'available') return false;
      if (state.availability === 'coming-soon' && card.getAttribute('data-status') !== 'coming-soon') return false;
      if (state.q) {
        var haystack = card.getAttribute('data-search') || '';
        var terms = state.q.toLowerCase().split(/\s+/).filter(Boolean);
        for (var i = 0; i < terms.length; i++) {
          if (haystack.indexOf(terms[i]) === -1) return false;
        }
      }
      return true;
    };

    var sortCards = function () {
      var sorted = order.slice();
      var price = function (card) {
        var raw = card.getAttribute('data-price');
        return raw === '' ? Number.POSITIVE_INFINITY : Number(raw);
      };
      if (state.sort === 'price-asc') sorted.sort(function (a, b) { return price(a.card) - price(b.card); });
      else if (state.sort === 'price-desc') sorted.sort(function (a, b) { return price(b.card) - price(a.card); });
      else if (state.sort === 'title') sorted.sort(function (a, b) {
        return a.card.getAttribute('data-title').localeCompare(b.card.getAttribute('data-title'));
      });
      else sorted.sort(function (a, b) { return a.index - b.index; });
      sorted.forEach(function (entry) { shopGrid.appendChild(entry.card); });
    };

    var syncUrl = function () {
      var next = new URLSearchParams();
      if (state.collection !== 'all') next.set('collection', state.collection);
      if (state.type !== 'all') next.set('type', state.type);
      if (state.q) next.set('q', state.q);
      if (state.sort !== 'featured') next.set('sort', state.sort);
      var query = next.toString();
      window.history.replaceState({}, '', window.location.pathname + (query ? '?' + query : ''));
    };

    var renderChips = function () {
      if (!chipRow) return;
      chipRow.innerHTML = '';
      var active = [];
      if (state.collection !== 'all') {
        var btn = $('[data-filter="collection"][data-value="' + state.collection + '"]');
        active.push({ key: 'collection', label: btn ? btn.getAttribute('data-label') : state.collection });
      }
      if (state.type !== 'all') active.push({ key: 'type', label: state.type === 'digital' ? 'Digital downloads' : 'Physical items' });
      if (state.availability !== 'all') active.push({ key: 'availability', label: state.availability === 'available' ? 'Available now' : 'Coming soon' });
      if (state.q) active.push({ key: 'q', label: '“' + state.q + '”' });
      active.forEach(function (item) {
        var chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'chip';
        chip.innerHTML = '<span></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12"/><path d="m18 6-12 12"/></svg>';
        chip.querySelector('span').textContent = item.label;
        chip.setAttribute('aria-label', 'Remove filter ' + item.label);
        chip.addEventListener('click', function () {
          if (item.key === 'q') { state.q = ''; if (shopSearch) shopSearch.value = ''; }
          else state[item.key] = 'all';
          apply();
        });
        chipRow.appendChild(chip);
      });
      chipRow.hidden = active.length === 0;
    };

    var apply = function () {
      var visible = 0;
      cards.forEach(function (card) {
        var show = matches(card);
        card.hidden = !show;
        if (show) { visible++; card.classList.add('is-in'); }
      });
      sortCards();
      if (countEl) {
        countEl.textContent = visible + (visible === 1 ? ' product' : ' products');
      }
      if (emptyEl) emptyEl.hidden = visible !== 0;
      $$('[data-filter]').forEach(function (btn) {
        var group = btn.getAttribute('data-filter');
        btn.setAttribute('aria-pressed', state[group] === btn.getAttribute('data-value') ? 'true' : 'false');
      });
      renderChips();
      syncUrl();
    };

    $$('[data-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state[btn.getAttribute('data-filter')] = btn.getAttribute('data-value');
        apply();
      });
    });
    if (shopSearch) {
      shopSearch.addEventListener('input', function () { state.q = shopSearch.value.trim(); apply(); });
      var shopForm = shopSearch.closest('form');
      if (shopForm) shopForm.addEventListener('submit', function (e) { e.preventDefault(); state.q = shopSearch.value.trim(); apply(); });
    }
    if (sortSelect) sortSelect.addEventListener('change', function () { state.sort = sortSelect.value; apply(); });
    var clearAll = $('[data-clear-filters]');
    if (clearAll) clearAll.addEventListener('click', function () {
      state = { collection: 'all', type: 'all', availability: 'all', q: '', sort: 'featured' };
      if (shopSearch) shopSearch.value = '';
      if (sortSelect) sortSelect.value = 'featured';
      apply();
    });

    apply();
  }

  /* ----------------------------------------------------------- cart page */
  var cartRoot = $('[data-cart-root]');
  if (cartRoot && cart) {
    var linesEl = $('[data-cart-lines]', cartRoot);
    var emptyCart = $('[data-cart-empty]', cartRoot);
    var filledCart = $('[data-cart-filled]', cartRoot);
    var subtotalEls = $$('[data-cart-subtotal]', cartRoot);
    var itemsEl = $('[data-cart-items]', cartRoot);

    var lineTemplate = function (line) {
      var el = document.createElement('li');
      el.className = 'cart-line';
      el.innerHTML =
        '<a class="cart-line__media" href="' + line.url + '" tabindex="-1" aria-hidden="true">' +
          (line.image ? '<img src="' + line.image + '" alt="">' : '') +
        '</a>' +
        '<div class="cart-line__body">' +
          '<h2 class="cart-line__title"><a href="' + line.url + '"></a></h2>' +
          '<p class="cart-line__meta">' +
            (line.type === 'digital'
              ? '<span class="tag tag--digital">Digital download</span>'
              : '<span class="tag">Shipped item</span>') +
            '<span data-unit></span>' +
          '</p>' +
          '<div class="cart-line__controls">' +
            '<div class="qty" data-qty>' +
              '<button type="button" data-step="down" aria-label="Decrease quantity"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M5 12h14"/></svg></button>' +
              '<input type="number" min="1" max="99" step="1" aria-label="Quantity" value="' + line.qty + '">' +
              '<button type="button" data-step="up" aria-label="Increase quantity"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M12 5v14"/><path d="M5 12h14"/></svg></button>' +
            '</div>' +
            '<button class="cart-line__remove" type="button" data-remove>' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 7h14"/><path d="M7 7v11.5A1.5 1.5 0 0 0 8.5 20h7a1.5 1.5 0 0 0 1.5-1.5V7"/></svg>Remove' +
            '</button>' +
          '</div>' +
        '</div>' +
        '<p class="cart-line__price" data-line-total></p>';
      el.querySelector('.cart-line__title a').textContent = line.title;
      el.querySelector('[data-unit]').textContent = money(line.price) + ' each';
      el.querySelector('[data-line-total]').textContent = money(line.price * line.qty);

      var input = el.querySelector('input');
      var clamp = function (v) { return Math.min(99, Math.max(1, parseInt(v, 10) || 1)); };
      el.querySelectorAll('.qty button').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var step = btn.getAttribute('data-step') === 'down' ? -1 : 1;
          cart.setQty(line.slug, clamp(Number(input.value) + step));
        });
      });
      input.addEventListener('change', function () { cart.setQty(line.slug, clamp(input.value)); });
      el.querySelector('[data-remove]').addEventListener('click', function () {
        cart.remove(line.slug);
        toast(line.title + ' removed.');
      });
      return el;
    };

    var renderCart = function () {
      var lines = cart.get();
      if (linesEl) {
        linesEl.innerHTML = '';
        lines.forEach(function (line) { linesEl.appendChild(lineTemplate(line)); });
      }
      var isEmpty = lines.length === 0;
      if (emptyCart) emptyCart.hidden = !isEmpty;
      if (filledCart) filledCart.hidden = isEmpty;
      subtotalEls.forEach(function (el) { el.textContent = money(cart.subtotal()); });
      if (itemsEl) {
        var count = cart.count();
        itemsEl.textContent = count + (count === 1 ? ' item' : ' items');
      }
    };
    renderCart();
    cart.subscribe(renderCart);
  }

  /* --------------------------------------------------------------- forms */
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

  function fieldError(input, message) {
    var wrapper = input.closest('.field') || input.parentElement;
    var errorEl = wrapper ? wrapper.querySelector('[data-error]') : null;
    if (message) {
      input.setAttribute('aria-invalid', 'true');
      if (errorEl) { errorEl.textContent = message; errorEl.hidden = false; }
    } else {
      input.removeAttribute('aria-invalid');
      if (errorEl) { errorEl.textContent = ''; errorEl.hidden = true; }
    }
  }

  function validate(form) {
    var firstInvalid = null;
    $$('input, textarea, select', form).forEach(function (input) {
      if (input.type === 'hidden' || input.type === 'submit') return;
      var value = (input.value || '').trim();
      var message = '';
      if (input.hasAttribute('required') && !value) {
        message = (input.getAttribute('data-label') || 'This field') + ' is required.';
      } else if (input.type === 'email' && value && !EMAIL_RE.test(value)) {
        message = 'Please enter a valid email address, for example you@example.com.';
      } else if (input.hasAttribute('required') && input.type === 'checkbox' && !input.checked) {
        message = 'Please confirm to continue.';
      } else if (input.getAttribute('data-minlength') && value.length < Number(input.getAttribute('data-minlength'))) {
        message = 'Please add a little more detail (at least ' + input.getAttribute('data-minlength') + ' characters).';
      }
      fieldError(input, message);
      if (message && !firstInvalid) firstInvalid = input;
    });
    if (firstInvalid) firstInvalid.focus();
    return !firstInvalid;
  }

  function setStatus(form, tone, html) {
    var status = $('[data-status]', form);
    if (!status) return;
    status.hidden = false;
    status.setAttribute('data-tone', tone);
    status.innerHTML = html;
  }

  function mailtoLink(email, subject, body) {
    return 'mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }

  function submitForm(form, endpoint, payload, onSuccess, onFallback) {
    var button = $('button[type="submit"]', form);
    if (button) { button.disabled = true; button.classList.add('is-disabled'); }
    var restore = function () { if (button) { button.disabled = false; button.classList.remove('is-disabled'); } };

    if (!endpoint) { restore(); onFallback(); return; }

    window.fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload)
    })
      .then(function (response) {
        restore();
        if (response.ok) onSuccess();
        else onFallback('We could not reach our mail service just then.');
      })
      .catch(function () {
        restore();
        onFallback('We could not reach our mail service just then.');
      });
  }

  /* newsletter */
  $$('[data-newsletter]').forEach(function (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!validate(form)) return;
      var email = $('input[type="email"]', form).value.trim();
      var endpoint = form.getAttribute('data-endpoint');
      var fallbackEmail = form.getAttribute('data-fallback-email');
      submitForm(
        form,
        endpoint,
        { email: email, source: window.location.pathname },
        function () {
          setStatus(form, 'success', (CONFIG.newsletter && CONFIG.newsletter.successMessage) || 'You are on the list.');
          form.reset();
        },
        function (prefix) {
          setStatus(
            form,
            'info',
            (prefix ? prefix + ' ' : '') +
              'Our newsletter opens with the first collection. Send us one line at <a href="' +
              mailtoLink(fallbackEmail, 'Add me to the LYMIRA list', 'Please add ' + email + ' to the LYMIRA newsletter.') +
              '">' + fallbackEmail + '</a> and we will add you by hand — no automation required.'
          );
        }
      );
    });
  });

  /* contact */
  $$('[data-contact-form]').forEach(function (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!validate(form)) return;
      var data = {};
      $$('input, textarea, select', form).forEach(function (input) {
        if (input.name) data[input.name] = input.type === 'checkbox' ? input.checked : input.value.trim();
      });
      var endpoint = form.getAttribute('data-endpoint');
      var fallbackEmail = form.getAttribute('data-fallback-email');
      submitForm(
        form,
        endpoint,
        data,
        function () {
          setStatus(form, 'success', (CONFIG.contactForm && CONFIG.contactForm.successMessage) || 'Thank you — your message is with us.');
          form.reset();
        },
        function (prefix) {
          var body =
            'Name: ' + (data.name || '') + '\n' +
            'Email: ' + (data.email || '') + '\n' +
            'Subject: ' + (data.subject || '') + '\n\n' +
            (data.message || '');
          var link = mailtoLink(fallbackEmail, 'LYMIRA enquiry: ' + (data.subject || 'General'), body);
          setStatus(
            form,
            'info',
            (prefix ? prefix + ' ' : '') +
              'Your message is ready to send from your own email app — <a href="' + link + '">open it here</a>, ' +
              'or write to <a href="mailto:' + fallbackEmail + '">' + fallbackEmail + '</a>. ' +
              'Nothing has been sent yet, so nothing is lost.'
          );
          window.location.href = link;
        }
      );
    });
  });

  /* clear inline errors as the visitor types */
  document.addEventListener('input', function (event) {
    var input = event.target;
    if (input.matches && input.matches('input, textarea, select') && input.getAttribute('aria-invalid') === 'true') {
      fieldError(input, '');
    }
  });

  /* expose a couple of helpers for the checkout script */
  window.LYMIRA = window.LYMIRA || {};
  window.LYMIRA.ui = { toast: toast, validate: validate, setStatus: setStatus, mailtoLink: mailtoLink, submitForm: submitForm, $: $, $$: $$ };
})(window, document);
