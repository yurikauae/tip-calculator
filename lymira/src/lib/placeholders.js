'use strict';

/**
 * Branded image placeholders.
 * -----------------------------------------------------------------------------
 * Any image referenced in content that does not exist yet in assets/images is
 * generated here as a soft, editorial SVG in LYMIRA colours. Drop a real photo
 * (same filename, .jpg/.webp/.svg) into assets/images and update the `src` in
 * the content file — the placeholder is simply no longer generated.
 */

const PALETTES = [
  { a: '#0b2e27', b: '#144034', shape: '#e7d9b7', line: '#7e9a8a', mark: '#e7d9b7' }, // deep emerald
  { a: '#fbf7f0', b: '#efe5d5', shape: '#0f3d33', line: '#b08d38', mark: '#0f3d33' }, // ivory
  { a: '#e9e0d1', b: '#d6c7b0', shape: '#0f3d33', line: '#b07f62', mark: '#0f3d33' }, // sand
  { a: '#dee7e1', b: '#c7d6cc', shape: '#0f3d33', line: '#b08d38', mark: '#0f3d33' }, // sage
  { a: '#f5efe4', b: '#e4d6c3', shape: '#1c5c4a', line: '#b08d38', mark: '#1c5c4a' }, // warm neutral
];

/** Stable hash so a given path always yields the same image. */
function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/** Sensible pixel dimensions for each area of the site. */
function dimensionsFor(path) {
  if (/\/(hero|journal-hero)\./.test(path)) return { w: 1800, h: 1100 };
  if (/\/home\//.test(path)) return { w: 1400, h: 1750 };
  if (/\/journal\//.test(path)) return { w: 1600, h: 900 };
  if (/\/collections\//.test(path)) return { w: 1200, h: 1600 };
  if (/\/products\//.test(path)) return { w: 1200, h: 1500 };
  if (/og-/.test(path)) return { w: 1200, h: 630 };
  return { w: 1200, h: 1500 };
}

function composition(variant, w, h, p) {
  const cx = w / 2;
  const cy = h / 2;
  switch (variant) {
    case 0: // arch
      return `
        <path d="M ${cx - w * 0.22} ${h * 0.78} L ${cx - w * 0.22} ${h * 0.42}
                 a ${w * 0.22} ${w * 0.22} 0 0 1 ${w * 0.44} 0
                 L ${cx + w * 0.22} ${h * 0.78} Z"
              fill="${p.shape}" opacity=".14"/>
        <line x1="${w * 0.1}" y1="${h * 0.78}" x2="${w * 0.9}" y2="${h * 0.78}" stroke="${p.line}" stroke-width="1.5" opacity=".5"/>
        <circle cx="${cx}" cy="${h * 0.34}" r="${w * 0.06}" fill="${p.line}" opacity=".28"/>`;
    case 1: // horizon + sun
      return `
        <circle cx="${w * 0.68}" cy="${h * 0.36}" r="${Math.min(w, h) * 0.22}" fill="${p.shape}" opacity=".16"/>
        <line x1="0" y1="${h * 0.62}" x2="${w}" y2="${h * 0.62}" stroke="${p.line}" stroke-width="1.5" opacity=".45"/>
        <rect x="${w * 0.08}" y="${h * 0.66}" width="${w * 0.3}" height="${h * 0.2}" fill="${p.shape}" opacity=".1"/>`;
    case 2: // overlapping circles
      return `
        <circle cx="${w * 0.4}" cy="${cy}" r="${Math.min(w, h) * 0.26}" fill="${p.shape}" opacity=".13"/>
        <circle cx="${w * 0.6}" cy="${cy}" r="${Math.min(w, h) * 0.26}" fill="${p.line}" opacity=".13"/>
        <line x1="${w * 0.12}" y1="${h * 0.86}" x2="${w * 0.88}" y2="${h * 0.86}" stroke="${p.line}" stroke-width="1.5" opacity=".4"/>`;
    case 3: // soft bands
      return `
        <rect x="0" y="${h * 0.2}" width="${w}" height="${h * 0.12}" fill="${p.shape}" opacity=".1"/>
        <rect x="0" y="${h * 0.52}" width="${w}" height="${h * 0.28}" fill="${p.shape}" opacity=".08"/>
        <circle cx="${w * 0.78}" cy="${h * 0.24}" r="${Math.min(w, h) * 0.08}" fill="${p.line}" opacity=".3"/>`;
    default: // column + leaf
      return `
        <rect x="${cx - w * 0.1}" y="${h * 0.24}" width="${w * 0.2}" height="${h * 0.54}" rx="${w * 0.1}" fill="${p.shape}" opacity=".13"/>
        <path d="M ${cx} ${h * 0.72} C ${cx - w * 0.14} ${h * 0.6}, ${cx - w * 0.12} ${h * 0.4}, ${cx} ${h * 0.3}
                 C ${cx + w * 0.12} ${h * 0.4}, ${cx + w * 0.14} ${h * 0.6}, ${cx} ${h * 0.72} Z"
              fill="none" stroke="${p.line}" stroke-width="2" opacity=".45"/>`;
  }
}

/** Generate one placeholder SVG for an image path. */
function placeholder(path) {
  const { w, h } = dimensionsFor(path);
  const seed = hash(path);
  const p = PALETTES[seed % PALETTES.length];
  const variant = Math.floor(seed / 7) % 5;
  const id = 'g' + (seed % 99999);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="presentation">
  <defs>
    <linearGradient id="${id}" x1="0" y1="0" x2="0.6" y2="1">
      <stop offset="0" stop-color="${p.a}"/>
      <stop offset="1" stop-color="${p.b}"/>
    </linearGradient>
    <filter id="${id}n" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" stitchTiles="stitch"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#${id})"/>
  ${composition(variant, w, h, p)}
  <rect width="${w}" height="${h}" filter="url(#${id}n)" opacity=".045"/>
  <g transform="translate(${w - 96} ${h - 78})" fill="none" stroke="${p.mark}" stroke-opacity=".55" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
    <path d="M0 0v30h18"/>
    <path d="M15 0l7.5 12L30 0"/>
    <path d="M22.5 12v18"/>
  </g>
</svg>`;
}

/* -------------------------------------------------------------------------- */
/* Brand assets                                                                */
/* -------------------------------------------------------------------------- */

function favicon() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <rect width="64" height="64" rx="10" fill="#0f3d33"/>
  <g fill="none" stroke="#e7d9b7" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M18 18v28h15"/>
    <path d="M32 18l7 11 7-11"/>
    <path d="M39 29v17"/>
  </g>
</svg>`;
}

function logoMark() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240">
  <rect width="240" height="240" fill="#0f3d33"/>
  <circle cx="120" cy="120" r="92" fill="none" stroke="#e7d9b7" stroke-opacity=".45" stroke-width="2"/>
  <g fill="none" stroke="#fbf7f0" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
    <path d="M78 82v76h40"/>
    <path d="M118 82l19 30 19-30"/>
    <path d="M137 112v46"/>
  </g>
</svg>`;
}

function ogDefault(site) {
  const tagline = site.brand.tagline;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
  <defs>
    <linearGradient id="og" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0b2e27"/>
      <stop offset="1" stop-color="#144034"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#og)"/>
  <circle cx="1010" cy="130" r="220" fill="#e7d9b7" opacity=".08"/>
  <circle cx="1010" cy="130" r="140" fill="#e7d9b7" opacity=".06"/>
  <text x="90" y="300" fill="#fbf7f0" font-family="Georgia, 'Times New Roman', serif" font-size="104" letter-spacing="34">LYMIRA</text>
  <text x="96" y="374" fill="#e7d9b7" font-family="Georgia, 'Times New Roman', serif" font-size="44" font-style="italic">${tagline}</text>
  <line x1="92" y1="420" x2="420" y2="420" stroke="#e7d9b7" stroke-opacity=".5" stroke-width="2"/>
  <text x="92" y="480" fill="#fbf7f0" fill-opacity=".72" font-family="Helvetica, Arial, sans-serif" font-size="26" letter-spacing="3">Digital products · Wellness · Lifestyle</text>
  <text x="92" y="530" fill="#fbf7f0" fill-opacity=".5" font-family="Helvetica, Arial, sans-serif" font-size="22" letter-spacing="3">${site.site.domain}</text>
</svg>`;
}

module.exports = { placeholder, favicon, logoMark, ogDefault, dimensionsFor };
