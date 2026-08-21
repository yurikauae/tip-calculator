'use strict';

/** Escape text for safe insertion into HTML. */
function esc(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Escape for an attribute value (same rules, named for readability). */
const attr = esc;

/** Strip tags — used for meta descriptions built from body copy. */
function strip(value) {
  return String(value == null ? '' : value).replace(/<[^>]*>/g, '');
}

/** Truncate on a word boundary, for meta descriptions. */
function truncate(value, max = 158) {
  const text = strip(value).replace(/\s+/g, ' ').trim();
  if (text.length <= max) return text;
  return text.slice(0, text.lastIndexOf(' ', max - 1)).replace(/[,.;:—-]$/, '') + '…';
}

/** Format a price. `null` prices render as the fallback (used for coming soon). */
function money(amount, currency, fallback = 'Price on release') {
  if (amount == null || Number.isNaN(Number(amount))) return fallback;
  const n = Number(amount);
  const formatted = Number.isInteger(n) ? String(n) : n.toFixed(2);
  return `${currency.symbol} ${formatted}`;
}

/** 2026-08-04 -> 4 August 2026 */
function formatDate(iso) {
  const [y, m, d] = String(iso).split('-').map(Number);
  const months = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'];
  return `${d} ${months[m - 1]} ${y}`;
}

function slugify(value) {
  return String(value)
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** Join class names, dropping falsy values. */
function cx(...parts) {
  return parts.filter(Boolean).join(' ');
}

/**
 * Render content blocks used by posts and legal pages.
 * Block text may contain simple inline HTML (links, <em>), so it is not escaped.
 */
function renderBlocks(blocks = []) {
  return blocks
    .map((block) => {
      switch (block.t) {
        case 'h2':
          return `<h2 id="${attr(slugify(block.text))}">${block.text}</h2>`;
        case 'h3':
          return `<h3>${block.text}</h3>`;
        case 'quote':
          return `<blockquote class="pull-quote"><p>${block.text}</p>${
            block.cite ? `<cite>${block.cite}</cite>` : ''
          }</blockquote>`;
        case 'list':
          return `<ul class="prose-list">${block.items
            .map((item) => `<li>${item}</li>`)
            .join('')}</ul>`;
        case 'note':
          return `<aside class="prose-note"><p>${block.text}</p></aside>`;
        case 'p':
        default:
          return `<p>${block.text}</p>`;
      }
    })
    .join('\n');
}

/** Build a JSON-LD script tag. */
function jsonLd(data) {
  const json = JSON.stringify(data, null, 2).replace(/</g, '\\u003c');
  return `<script type="application/ld+json">${json}</script>`;
}

module.exports = { esc, attr, strip, truncate, money, formatDate, slugify, cx, renderBlocks, jsonLd };
