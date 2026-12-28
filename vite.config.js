import { resolve } from 'node:path';

import { defineConfig } from 'vite';

import {
  getPageContent,
  getPageSeo,
  getPageStructuredData,
  getStaticLocale,
  homeUrl,
  supportedLocales,
  siteConfig,
} from './src/config/site.js';
import { renderLandingPage } from './src/components/LandingPage.js';
import { renderPrivacyPage } from './src/components/PrivacyPage.js';
import { renderSupportPage } from './src/components/SupportPage.js';

function getPageKeyFromContext(context) {
  const filename = context?.filename?.replaceAll('\\', '/');
  const path = context?.path?.replaceAll('\\', '/');

  if (filename?.endsWith('/soporte/index.html') || path?.includes('/soporte/')) return 'support';
  if (filename?.endsWith('/apoyo/index.html') || path?.includes('/apoyo/')) return 'help';
  if (filename?.endsWith('/privacy/index.html') || path?.includes('/privacy/')) {
    return 'privacy';
  }

  return 'home';
}

function buildMetaTokens(pageKey, locale) {
  const seo = getPageSeo(pageKey, locale);
  const structuredData = JSON.stringify(getPageStructuredData(pageKey, locale), null, 2);
  const ogImage = new URL(seo.ogImagePath, seo.siteUrl).toString();
  const ogLocale = ({ es: 'es_MX', en: 'en_US', ru: 'ru_RU', 'pt-BR': 'pt_BR' })[locale];

  return {
    '%PAGE_TITLE%': seo.title,
    '%PAGE_DESCRIPTION%': seo.description,
    '%PAGE_URL%': seo.pageUrl,
    '%PAGE_OG_IMAGE%': ogImage,
    '%SITE_NAME%': siteConfig.brand.name,
    '%PAGE_AUTHOR%': siteConfig.brand.owner,
    '%OG_TYPE%': seo.ogType,
    '%PAGE_LOCALE%': ogLocale,
    '%TWITTER_CARD%': seo.twitterCard,
    '%STRUCTURED_DATA%': structuredData,
    '%ALTERNATE_LINKS%': pageKey === 'home'
      ? [...supportedLocales.map(lang => `<link rel="alternate" hreflang="${lang}" href="${homeUrl(lang)}" />`),
        `<link rel="alternate" hreflang="x-default" href="${homeUrl()}" />`].join('\n    ')
      : '',
  };
}

function renderStaticPage(pageKey, locale) {
  const content = getPageContent(pageKey, locale);

  if (pageKey === 'support' || pageKey === 'help') return renderSupportPage(content);
  return pageKey === 'privacy' ? renderPrivacyPage(content) : renderLandingPage(content);
}

function buildRobotsTxt() {
  return `User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap.xml', siteConfig.seo.siteUrl).toString()}\n`;
}

function buildSitemapXml() {
  const pages = ['home', 'privacy', 'support', 'help'];
  const urls = [
    ...supportedLocales.map(locale => ({ pageKey: 'home', locale })),
    ...pages.filter(pageKey => pageKey !== 'home').map(pageKey => ({ pageKey, locale: getStaticLocale(pageKey) })),
  ].map(({ pageKey, locale }) => {
      const seo = getPageSeo(pageKey, locale);
      const changefreq = pageKey === 'home' ? 'weekly' : 'monthly';
      const priority = pageKey === 'home' ? '1.0' : '0.6';

      return `  <url>\n    <loc>${seo.pageUrl}</loc>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        english: resolve(__dirname, 'en/index.html'),
        russian: resolve(__dirname, 'ru/index.html'),
        portuguese: resolve(__dirname, 'pt-br/index.html'),
        privacy: resolve(__dirname, 'privacy/index.html'),
        support: resolve(__dirname, 'soporte/index.html'),
        help: resolve(__dirname, 'apoyo/index.html'),
      },
    },
  },
  plugins: [
    {
      name: 'aphidex-static-pages',
      transformIndexHtml(html, context) {
        const pageKey = getPageKeyFromContext(context);
        const filename = context?.filename?.replaceAll('\\', '/') ?? '';
        const locale = filename.endsWith('/en/index.html') ? 'en'
          : filename.endsWith('/ru/index.html') ? 'ru'
          : filename.endsWith('/pt-br/index.html') ? 'pt-BR'
          : getStaticLocale(pageKey);
        const tokens = {
          ...buildMetaTokens(pageKey, locale),
          '%PAGE_CONTENT%': renderStaticPage(pageKey, locale),
        };

        return Object.entries(tokens).reduce(
          (output, [token, value]) => output.replaceAll(token, value),
          html,
        );
      },
    },
    {
      name: 'aphidex-seo-files',
      generateBundle() {
        this.emitFile({ type: 'asset', fileName: 'robots.txt', source: buildRobotsTxt() });
        this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: buildSitemapXml() });
      },
    },
  ],
});
