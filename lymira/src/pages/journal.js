'use strict';

const { esc, attr, formatDate, renderBlocks, truncate } = require('../lib/html');
const { icon, monogram } = require('../lib/icons');
const { breadcrumbs, sectionHead, postCard, figure, button } = require('../lib/components');

/* ------------------------------------------------------------ index page */
function journalIndex(ctx) {
  const { site, pages, posts } = ctx;
  const page = pages.journal;
  const [lead, ...rest] = posts;
  const categories = Array.from(new Set(posts.map((p) => p.category)));

  const main = `
  <div class="wrap">${breadcrumbs([{ label: 'Home', href: '/' }, { label: 'Her Soul Remembered' }])}</div>

  <section class="journal-hero">
    <div class="journal-hero__mark">${monogram(340)}</div>
    <div class="wrap">
      <div class="journal-hero__inner">
        <p class="kicker">${esc(page.kicker)}</p>
        <h1>${esc(page.heading)}</h1>
        <p class="lede">${esc(page.lede)}</p>
      </div>
    </div>
  </section>

  <section class="section section--tight">
    <div class="wrap">
      <p class="lede" style="max-width:44rem">${esc(page.intro)}</p>
      <p class="card__meta" style="margin-top:1.5rem">
        ${categories.map((c) => `<span class="tag tag--soft">${esc(c)}</span>`).join('')}
      </p>
    </div>
  </section>

  <section class="section section--tight">
    <div class="wrap">
      ${postCard(lead, { featured: true })}
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      ${sectionHead({ kicker: 'More writing', heading: 'From the journal' })}
      <div class="grid grid--3">${rest.map((p) => postCard(p)).join('')}</div>
      <aside class="prose-note" style="max-width:52rem;margin-top:3rem"><p>${esc(page.disclaimer)}</p></aside>
    </div>
  </section>`;

  return {
    title: page.metaTitle,
    description: page.metaDescription,
    path: '/journal/',
    bodyClass: 'is-journal',
    main,
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'Blog',
        name: 'Her Soul Remembered',
        url: site.site.url + '/journal/',
        description: page.metaDescription,
        publisher: { '@type': 'Organization', name: 'LYMIRA' },
        blogPost: posts.map((p) => ({
          '@type': 'BlogPosting',
          headline: p.title,
          url: `${site.site.url}/journal/${p.slug}/`,
          datePublished: p.date,
        })),
      },
    ],
  };
}

/* ---------------------------------------------------------- article page */
function journalPost(post, ctx) {
  const { site, posts, pages } = ctx;
  const url = `/journal/${post.slug}/`;
  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const shareUrl = encodeURIComponent(site.site.url + url);
  const shareText = encodeURIComponent(post.title + ' — Her Soul Remembered, LYMIRA');

  const main = `
  <div class="wrap">${breadcrumbs([
    { label: 'Home', href: '/' },
    { label: 'Her Soul Remembered', href: '/journal/' },
    { label: post.title },
  ])}</div>

  <article>
    <header class="wrap article-head">
      <p class="kicker">${esc(post.category)}</p>
      <h1>${esc(post.title)}</h1>
      <p class="lede">${esc(post.excerpt)}</p>
      <p class="article-meta">
        <time datetime="${attr(post.date)}">${formatDate(post.date)}</time>
        <span class="dot"></span>${post.readingTime} min read
        <span class="dot"></span>${esc(post.author)}
      </p>
    </header>

    <div class="wrap article-media">
      ${figure(post.image, { ratio: '16/9', eager: true })}
    </div>

    <div class="wrap">
      <div class="article-body prose">
        ${renderBlocks(post.body)}
      </div>

      <footer class="article-foot">
        <a class="link-arrow" href="/journal/">${icon('arrowLeft')}All writing</a>
        <span class="share-links">
          Share
          <a class="icon-btn" href="https://www.pinterest.com/pin/create/button/?url=${shareUrl}&description=${shareText}"
            target="_blank" rel="noopener noreferrer" aria-label="Share on Pinterest">${icon('pinterest')}</a>
          <a class="icon-btn" href="mailto:?subject=${shareText}&body=${shareUrl}" aria-label="Share by email">${icon('mail')}</a>
        </span>
      </footer>
    </div>
  </article>

  <section class="section section--ivory2">
    <div class="wrap">
      ${sectionHead({ kicker: 'Keep reading', heading: 'More from Her Soul Remembered', link: { href: '/journal/', label: 'All writing' } })}
      <div class="grid grid--3">${more.map((p) => postCard(p)).join('')}</div>
    </div>
  </section>

  <section class="section section--tight">
    <div class="wrap text-center">
      <p class="italic-note">${esc(pages.journal.disclaimer)}</p>
      <div class="btn-row" style="justify-content:center;margin-top:1.5rem">
        ${button({ href: '/shop/?collection=journals-planners', label: 'Journals & planners', variant: 'ghost', icon: 'arrowRight' })}
      </div>
    </div>
  </section>`;

  return {
    title: post.title,
    description: truncate(post.excerpt),
    path: url,
    ogType: 'article',
    ogImage: post.image ? post.image.src : undefined,
    main,
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.title,
        description: truncate(post.excerpt, 300),
        image: post.image ? site.site.url + post.image.src : undefined,
        datePublished: post.date,
        dateModified: post.date,
        author: { '@type': 'Organization', name: post.author },
        publisher: {
          '@type': 'Organization',
          name: 'LYMIRA',
          logo: { '@type': 'ImageObject', url: site.site.url + '/assets/images/logo-mark.svg' },
        },
        mainEntityOfPage: site.site.url + url,
        articleSection: post.category,
        isAccessibleForFree: true,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: site.site.url + '/' },
          { '@type': 'ListItem', position: 2, name: 'Her Soul Remembered', item: site.site.url + '/journal/' },
          { '@type': 'ListItem', position: 3, name: post.title, item: site.site.url + url },
        ],
      },
    ],
  };
}

module.exports = { journalIndex, journalPost };
