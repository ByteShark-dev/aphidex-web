import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { getPageContent, getPageSeo, getPageStructuredData, homeUrl, supportedLocales } from '../src/config/site.js';
import { renderLandingPage } from '../src/components/LandingPage.js';

const routes = { es: '', en: 'en/', ru: 'ru/', 'pt-BR': 'pt-br/' };
test('product pages have localized static content, canonical URLs and structured data', async () => {
  const sitemap = await readFile('dist/sitemap.xml', 'utf8');
  const robots = await readFile('dist/robots.txt', 'utf8');
  assert.match(robots, /Sitemap: https:\/\/aphidex\.byteshark\.app\/sitemap\.xml/);
  assert.deepEqual(supportedLocales, Object.keys(routes));
  for (const [locale, route] of Object.entries(routes)) {
    const url = homeUrl(locale);
    const content = getPageContent('home', locale);
    const seo = getPageSeo('home', locale);
    const graph = getPageStructuredData('home', locale)['@graph'];
    const html = await readFile('dist/' + route + 'index.html', 'utf8');
    assert.equal(seo.pageUrl, url);
    assert.ok(sitemap.includes('<loc>' + url + '</loc>'));
    assert.ok(html.includes('lang="' + locale + '"'));
    assert.ok(html.includes('rel="canonical" href="' + url + '"'));
    for (const lang of supportedLocales) {
      assert.ok(html.includes('hreflang="' + lang + '" href="' + homeUrl(lang) + '"'));
    }
    assert.ok(html.includes(seo.title));
    assert.ok(html.includes('property="og:description"'));
    assert.ok(html.includes('id="faq"'));
    assert.ok(html.includes('1.5.1'));
    assert.doesNotMatch(html, /1\.4\.0|pending review|remains in review|pendiente de revisión|sigue en revisión|ожидает проверки|aguarda revisão/i);
    const storeAnswer = content.page.faq.items.at(-1)[1];
    for (const text of ['1.5.1', 'Google Play', 'App Store']) {
      assert.ok(storeAnswer.includes(text));
      assert.ok(content.page.update.body.includes(text));
    }
    assert.doesNotMatch(html, /%PAGE_|%STRUCTURED_DATA%|%ALTERNATE_LINKS%/);
    assert.doesNotMatch(html, /scanner|escáner/i);
    const json = JSON.parse(html.match(/<script id="structured-data" type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    assert.deepEqual(json, getPageStructuredData('home', locale));
    assert.deepEqual(graph.find(x => x['@type'] === 'SoftwareApplication').inLanguage, supportedLocales);
    assert.equal(graph.find(x => x['@type'] === 'FAQPage').mainEntity.length, content.page.faq.items.length);
    assert.ok(renderLandingPage(content).includes(content.page.features.items[0].title));
    assert.deepEqual(content.page.metrics.items.map(x => x.value), ['3,000+', '2', '4']);
  }
});

test('privacy and support retain their existing canonical routes', () => {
  for (const [key, path] of [['privacy', 'privacy/'], ['support', 'soporte/'], ['help', 'apoyo/']]) {
    assert.equal(getPageSeo(key, 'es').pageUrl, 'https://aphidex.byteshark.app/' + path);
  }
});
