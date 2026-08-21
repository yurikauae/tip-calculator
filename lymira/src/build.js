#!/usr/bin/env node
'use strict';

/**
 * LYMIRA — static site build.
 * -----------------------------------------------------------------------------
 *   npm run build     render everything into dist/
 *   npm run dev       build, then rebuild on any change in content/, src/, assets/
 *   npm run serve     serve dist/ on http://localhost:4321
 *
 * Output is plain HTML, CSS, JS and SVG: deploy dist/ to any static host
 * (Netlify, Vercel, Cloudflare Pages, S3, a plain web server).
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const ASSETS = path.join(ROOT, 'assets');

const site = require(path.join(ROOT, 'content/site.js'));
const collections = require(path.join(ROOT, 'content/collections.js'));
const products = require(path.join(ROOT, 'content/products.js'));
const postsRaw = require(path.join(ROOT, 'content/posts.js'));
const faq = require(path.join(ROOT, 'content/faq.js'));
const pages = require(path.join(ROOT, 'content/pages.js'));
const testimonialData = require(path.join(ROOT, 'content/testimonials.js'));

const { layout } = require('./lib/layout');
const { placeholder, favicon, logoMark, ogDefault } = require('./lib/placeholders');

const home = require('./pages/home');
const shop = require('./pages/shop');
const productPage = require('./pages/product');
const about = require('./pages/about');
const findYourMore = require('./pages/find-your-more');
const { journalIndex, journalPost } = require('./pages/journal');
const contact = require('./pages/contact');
const faqPage = require('./pages/faq');
const legal = require('./pages/legal');
const { cartPage, checkoutPage, notFoundPage } = require('./pages/cart');

/* -------------------------------------------------------------- context */
const posts = postsRaw.slice().sort((a, b) => (a.date < b.date ? 1 : -1));
const collectionsById = collections.reduce((acc, c) => {
  acc[c.id] = c;
  return acc;
}, {});

const ctx = {
  site,
  collections,
  collectionsById,
  products,
  posts,
  faq,
  pages,
  testimonialData,
  currency: site.currency,
};

/* ------------------------------------------------------------ utilities */
function rmrf(target) {
  if (fs.existsSync(target)) fs.rmSync(target, { recursive: true, force: true });
}

function writeFile(relative, contents) {
  const full = path.join(DIST, relative);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, contents, 'utf8');
}

function copyDir(from, to) {
  fs.mkdirSync(to, { recursive: true });
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    const src = path.join(from, entry.name);
    const dest = path.join(to, entry.name);
    if (entry.isDirectory()) copyDir(src, dest);
    else fs.copyFileSync(src, dest);
  }
}

function routeToFile(route) {
  if (route.endsWith('.html')) return route.replace(/^\//, '');
  return path.posix.join(route.replace(/^\//, ''), 'index.html');
}

/* --------------------------------------------------------------- render */
function renderAll() {
  const rendered = [];
  const add = (opts) => {
    rendered.push({ ...opts, html: layout(opts, ctx) });
  };

  add(home(ctx));
  add(shop(ctx));
  products.forEach((p) => add(productPage(p, ctx)));
  add(about(ctx));
  add(findYourMore(ctx));
  add(journalIndex(ctx));
  posts.forEach((p) => add(journalPost(p, ctx)));
  add(contact(ctx));
  add(faqPage(ctx));
  add(legal(pages.privacy, '/privacy/', ctx));
  add(legal(pages.terms, '/terms/', ctx));
  add(legal(pages.refund, '/refund-policy/', ctx));
  add(cartPage(ctx));
  add(checkoutPage(ctx));
  add(notFoundPage(ctx));

  return rendered;
}

/* ----------------------------------------------------- runtime js config */
function buildConfigJs() {
  const config = {
    currency: site.currency,
    checkout: { enabled: site.checkout.enabled, provider: site.checkout.provider },
    contact: { email: site.contact.email },
    newsletter: { successMessage: site.newsletter.successMessage },
    contactForm: { successMessage: site.contactForm.successMessage },
    siteUrl: site.site.url,
  };
  return `/* Generated from content/site.js by src/build.js — do not edit by hand. */
window.LYMIRA_CONFIG = ${JSON.stringify(config, null, 2)};
`;
}

/* --------------------------------------------------------------- sitemap */
function buildSitemap(rendered) {
  const today = new Date().toISOString().slice(0, 10);
  const urls = rendered
    .filter((page) => !page.noindex && !page.path.endsWith('.html'))
    .map((page) => {
      const priority =
        page.path === '/' ? '1.0' : page.path.startsWith('/shop') ? '0.8' : page.path.startsWith('/journal') ? '0.7' : '0.6';
      const changefreq = page.path === '/' || page.path === '/shop/' ? 'weekly' : 'monthly';
      return `  <url>
    <loc>${site.site.url}${page.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

function buildRobots() {
  return `User-agent: *
Allow: /
Disallow: /cart/
Disallow: /checkout/

Sitemap: ${site.site.url}/sitemap.xml
`;
}

/* ------------------------------------------------------- caching headers */
/** Netlify / Cloudflare Pages style headers. Ignored by hosts that do not read them. */
function buildHeaders() {
  return `/assets/*
  Cache-Control: public, max-age=31536000, immutable

/*.html
  Cache-Control: public, max-age=0, must-revalidate

/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: SAMEORIGIN
`;
}

/* ----------------------------------------------------- image placeholders */
function ensureImages(rendered) {
  const referenced = new Set();
  const re = /\/assets\/images\/[A-Za-z0-9._/-]+\.(?:svg|png|jpg|jpeg|webp)/g;
  rendered.forEach((page) => {
    const matches = page.html.match(re);
    if (matches) matches.forEach((m) => referenced.add(m));
  });
  referenced.add('/assets/images/favicon.svg');
  referenced.add('/assets/images/logo-mark.svg');
  referenced.add(site.site.defaultOgImage);

  const generated = [];
  referenced.forEach((ref) => {
    const relative = ref.replace(/^\//, '');
    const distPath = path.join(DIST, relative);
    if (fs.existsSync(distPath)) return;

    let svg;
    if (ref.endsWith('/favicon.svg')) svg = favicon();
    else if (ref.endsWith('/logo-mark.svg')) svg = logoMark();
    else if (ref === site.site.defaultOgImage) svg = ogDefault(site);
    else if (ref.endsWith('.svg')) svg = placeholder(ref);
    else return; // a real raster image is expected here but missing

    fs.mkdirSync(path.dirname(distPath), { recursive: true });
    fs.writeFileSync(distPath, svg, 'utf8');
    generated.push(ref);
  });
  return { referenced, generated };
}

/* ---------------------------------------------------------------- checks */
function runChecks(rendered) {
  const errors = [];
  const warnings = [];

  // Brand spelling — LYMIRA only, never Lumira / Lamira / Lemira / Lymra.
  const misspellings = /\b(lumira|lamira|lemira|lymra|lymira collective)\b/gi;
  rendered.forEach((page) => {
    const found = page.html.match(misspellings);
    if (found) errors.push(`Brand misspelling ${JSON.stringify([...new Set(found)])} on ${page.path}`);
  });

  // Alt text on every content image.
  rendered.forEach((page) => {
    const imgs = page.html.match(/<img[^>]*>/g) || [];
    imgs.forEach((tag) => {
      if (!/\salt=/.test(tag)) errors.push(`Image without alt attribute on ${page.path}: ${tag.slice(0, 80)}`);
    });
  });

  // Meta description length.
  rendered.forEach((page) => {
    const match = page.html.match(/<meta name="description" content="([^"]*)"/);
    if (!match) errors.push(`Missing meta description on ${page.path}`);
    else if (match[1].length > 165) warnings.push(`Long meta description (${match[1].length} chars) on ${page.path}`);
  });

  // Placeholder testimonials still in place.
  const placeholders = testimonialData.items.filter((t) => t.placeholder).length;
  if (placeholders) {
    warnings.push(
      `${placeholders} testimonial(s) are still placeholders — replace them with real customer words in content/testimonials.js before launch.`
    );
  }

  // Checkout status.
  if (!site.checkout.enabled) {
    warnings.push('Checkout is in launch-safe reservation mode. Connect a payment provider in content/site.js + assets/js/checkout.js when ready.');
  }
  if (!site.newsletter.endpoint) warnings.push('Newsletter endpoint is empty — the form falls back to a mailto invitation.');
  if (!site.contactForm.endpoint) warnings.push('Contact form endpoint is empty — the form falls back to the visitor’s email client.');

  return { errors, warnings };
}

/* ----------------------------------------------------------------- build */
function build() {
  const started = Date.now();
  rmrf(DIST);
  fs.mkdirSync(DIST, { recursive: true });

  const rendered = renderAll();

  // static assets first, so real images win over generated placeholders
  copyDir(ASSETS, path.join(DIST, 'assets'));
  writeFile('assets/js/config.js', buildConfigJs());

  rendered.forEach((page) => writeFile(routeToFile(page.path), page.html));
  writeFile('sitemap.xml', buildSitemap(rendered));
  writeFile('robots.txt', buildRobots());
  writeFile('_headers', buildHeaders());

  const { generated } = ensureImages(rendered);
  const { errors, warnings } = runChecks(rendered);

  const pageCount = rendered.length;
  console.log(`\nLYMIRA — build complete in ${Date.now() - started}ms`);
  console.log(`  ${pageCount} pages → dist/`);
  console.log(`  ${products.length} products · ${posts.length} journal posts · ${collections.length} collections`);
  if (generated.length) console.log(`  ${generated.length} branded image placeholders generated`);
  if (warnings.length) {
    console.log('\n  Notes before launch:');
    warnings.forEach((w) => console.log(`   • ${w}`));
  }
  if (errors.length) {
    console.error('\n  Build problems (fix these before deploying):');
    errors.forEach((e) => console.error(`   x ${e}`));
    console.error('');
    process.exitCode = 1;
    return;
  }
  console.log('');
}

/* ------------------------------------------------------------------ watch */
function watch() {
  const { spawnSync } = require('child_process');
  const dirs = [path.join(ROOT, 'content'), path.join(ROOT, 'src'), ASSETS];
  let timer = null;
  dirs.forEach((dir) => {
    fs.watch(dir, { recursive: true }, () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        // A fresh process guarantees every content and template module is re-read.
        spawnSync(process.execPath, [__filename], { stdio: 'inherit' });
      }, 120);
    });
  });
  console.log('Watching content/, src/ and assets/ for changes…  (Ctrl+C to stop)');
}

build();
if (process.argv.includes('--watch')) watch();
