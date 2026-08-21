'use strict';

/**
 * Inline SVG icons and brand marks.
 * All icons are 24x24, stroke-based, and inherit `currentColor`.
 */

const s = (body, extra = '') =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" ${extra}>${body}</svg>`;

const icons = {
  cart: s('<path d="M6.5 8h11l-1 11.5a1.5 1.5 0 0 1-1.5 1.4H9a1.5 1.5 0 0 1-1.5-1.4L6.5 8Z"/><path d="M9.5 8V6.6a2.5 2.5 0 0 1 5 0V8"/>'),
  search: s('<circle cx="11" cy="11" r="6.2"/><path d="m15.6 15.6 4 4"/>'),
  menu: s('<path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/>'),
  close: s('<path d="m6 6 12 12"/><path d="m18 6-12 12"/>'),
  arrowRight: s('<path d="M5 12h13"/><path d="m12.5 6 6 6-6 6"/>'),
  arrowLeft: s('<path d="M19 12H6"/><path d="m11.5 18-6-6 6-6"/>'),
  chevronDown: s('<path d="m6 9.5 6 6 6-6"/>'),
  check: s('<path d="m5 12.5 4.5 4.5L19 7.5"/>'),
  plus: s('<path d="M12 5v14"/><path d="M5 12h14"/>'),
  minus: s('<path d="M5 12h14"/>'),
  trash: s('<path d="M5 7h14"/><path d="M10 7V5.5A1.5 1.5 0 0 1 11.5 4h1A1.5 1.5 0 0 1 14 5.5V7"/><path d="M7 7v11.5A1.5 1.5 0 0 0 8.5 20h7a1.5 1.5 0 0 0 1.5-1.5V7"/>'),
  download: s('<path d="M12 4v11"/><path d="m7.5 10.5 4.5 4.5 4.5-4.5"/><path d="M5 19.5h14"/>'),
  sparkle: s('<path d="M12 4c.9 4.3 2.8 6.2 7 7-4.2.8-6.1 2.7-7 7-.9-4.3-2.8-6.2-7-7 4.2-.8 6.1-2.7 7-7Z"/>'),
  leaf: s('<path d="M5 19c0-7 4.5-11.5 14-12 0 9-4.5 13-9.5 13A4.5 4.5 0 0 1 5 19Z"/><path d="M8 16c2.5-3.2 5-5 8.5-6.5"/>'),
  heart: s('<path d="M12 19.5S4.5 15 4.5 9.9A3.9 3.9 0 0 1 12 8a3.9 3.9 0 0 1 7.5 1.9C19.5 15 12 19.5 12 19.5Z"/>'),
  mail: s('<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="m4.5 7 7.5 6 7.5-6"/>'),
  clock: s('<circle cx="12" cy="12" r="8"/><path d="M12 7.5V12l3 2"/>'),
  globe: s('<circle cx="12" cy="12" r="8"/><path d="M4 12h16"/><path d="M12 4c2.5 2.6 2.5 13.4 0 16-2.5-2.6-2.5-13.4 0-16Z"/>'),
  shield: s('<path d="M12 4l6.5 2.5v5c0 4-2.8 7-6.5 8.5-3.7-1.5-6.5-4.5-6.5-8.5v-5L12 4Z"/><path d="m9.5 12 1.8 1.8L15 10"/>'),
  file: s('<path d="M13.5 4H8a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8.5L13.5 4Z"/><path d="M13.5 4v4.5H18"/>'),
  quote: s('<path d="M9.5 7C7 8.3 5.5 10.4 5.5 13.2c0 2.2 1.3 3.8 3.2 3.8 1.7 0 2.9-1.2 2.9-2.8 0-1.6-1.1-2.7-2.6-2.7-.3 0-.6 0-.8.1.3-1.3 1.2-2.4 2.5-3.2L9.5 7Z"/><path d="M17.5 7C15 8.3 13.5 10.4 13.5 13.2c0 2.2 1.3 3.8 3.2 3.8 1.7 0 2.9-1.2 2.9-2.8 0-1.6-1.1-2.7-2.6-2.7-.3 0-.6 0-.8.1.3-1.3 1.2-2.4 2.5-3.2L17.5 7Z"/>'),
  instagram: s('<rect x="4" y="4" width="16" height="16" rx="4.5"/><circle cx="12" cy="12" r="3.6"/><circle cx="17.2" cy="6.8" r="1"/>'),
  pinterest: s('<circle cx="12" cy="12" r="8"/><path d="M10.2 20c-.4-1.6.1-3.4.5-5 .3-1.1-.5-2.9.6-3.9 1.4-1.3 3.6-.4 3.6 1.6 0 1.9-1.2 3.6-2.6 3.6-1 0-1.6-.8-1.4-1.8"/>'),
  tiktok: s('<path d="M14 4.5v9.9a3.4 3.4 0 1 1-2.8-3.3"/><path d="M14 4.5c.4 2.3 1.9 3.6 4.2 3.8"/>'),
};

/** LYMIRA wordmark, drawn as text in the display face for crisp scaling. */
function wordmark({ className = 'wordmark', title = 'LYMIRA' } = {}) {
  return `<span class="${className}" aria-hidden="true">LYMIRA</span><span class="sr-only">${title}</span>`;
}

/** Monogram used for the favicon, the footer mark and image placeholders. */
function monogram(size = 40) {
  return `<svg class="monogram" width="${size}" height="${size}" viewBox="0 0 48 48" role="img" aria-hidden="true" focusable="false">
  <circle cx="24" cy="24" r="23" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-width="1"/>
  <path d="M16 15v18h11" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M25 15l4.5 7 4.5-7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M29.5 22v11" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
</svg>`;
}

function icon(name, extra = '') {
  const svg = icons[name];
  if (!svg) throw new Error(`Unknown icon: ${name}`);
  return extra ? svg.replace('<svg ', `<svg ${extra} `) : svg;
}

module.exports = { icon, icons, wordmark, monogram };
