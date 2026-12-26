import { renderFooter, renderNavbar } from './SiteChrome.js';

export function renderSupportPage(content) {
  const { page, pageKey, links } = content;
  const link = (href, label, primary = false) =>
    `<a class="${primary ? 'cta-primary' : 'cta-secondary'}" href="${href}">${label}</a>`;
  const cards = pageKey === 'support'
    ? `<article class="info-card space-y-4">
        <h2 class="text-2xl font-bold text-on-surface">${page.report}</h2>
        <p class="leading-7 text-on-surface-variant">${page.guidance}</p>
        <div class="flex flex-wrap gap-3">${link(links.issues, page.issues, true)}
        ${link(links.email, page.email)}${link(links.repository, page.repository)}</div>
      </article>`
    : `<article class="info-card space-y-4">
        <h2 class="text-2xl font-bold text-on-surface">${page.kofiTitle}</h2>
        <p class="leading-7 text-on-surface-variant">${page.kofiBody}</p>
        ${link(links.kofi, page.kofi, true)}
      </article>
      <article class="info-card space-y-4">
        <h2 class="text-2xl font-bold text-on-surface">${page.techTitle}</h2>
        <p class="leading-7 text-on-surface-variant">${page.techBody}</p>
        <div class="flex flex-wrap gap-3">${link(links.issues, page.issues)}
        ${link(links.repository, page.repository)}${link(links.email, page.email)}</div>
      </article>`;
  return `${renderNavbar(content)}
    <main id="main-content" class="section-shell space-y-8 pb-24 pt-32">
      <h1 class="font-headline text-4xl font-bold text-on-surface sm:text-5xl">${page.title}</h1>
      <p class="max-w-3xl text-lg leading-8 text-on-surface-variant">${page.intro}</p>
      <div class="grid gap-5 lg:grid-cols-2">${cards}</div>
    </main>${renderFooter(content)}`;
}
