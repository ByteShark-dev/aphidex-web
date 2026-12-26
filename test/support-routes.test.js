import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { getPageContent, getPageSeo, getPageStructuredData } from '../src/config/site.js';
import { renderSupportPage } from '../src/components/SupportPage.js';

for (const locale of ['es', 'en', 'ru', 'pt-BR']) {
  test(`technical and community routes stay separate in ${locale}`, () => {
    const support = getPageContent('support', locale);
    const help = getPageContent('help', locale);
    const supportHtml = renderSupportPage(support);
    const helpHtml = renderSupportPage(help);
    assert.equal(support.locale, locale);
    assert.match(supportHtml, /https:\/\/github\.com\/ByteShark-dev\/aphidex\/issues/);
    assert.match(supportHtml, /mailto:soporte@byteshark\.app/);
    assert.doesNotMatch(supportHtml, /ko-fi\.com|\.\.\/apoyo\//);
    assert.ok(helpHtml.indexOf('https://ko-fi.com/bytesharkdev') < helpHtml.indexOf('https://github.com/ByteShark-dev/aphidex/issues'));
    for (const [key, path] of [['support', 'soporte/'], ['help', 'apoyo/']]) {
      const url = `https://aphidex.byteshark.app/${path}`;
      assert.equal(getPageSeo(key, locale).pageUrl, url);
      assert.equal(getPageStructuredData(key, locale)['@graph'].at(-1).url, url);
    }
  });
}

test('built static routes and sitemap use canonical URLs', async () => {
  const sitemap = await readFile('dist/sitemap.xml', 'utf8');
  const robots = await readFile('dist/robots.txt', 'utf8');
  assert.match(robots, /Sitemap: https:\/\/aphidex\.byteshark\.app\/sitemap\.xml/);
  for (const path of ['soporte', 'apoyo']) {
    const url = `https://aphidex.byteshark.app/${path}/`;
    const html = await readFile(`dist/${path}/index.html`, 'utf8');
    assert.ok(sitemap.includes(url));
    assert.ok(html.includes(url));
    assert.match(html, /<h1/);
    assert.doesNotMatch(html, /%PAGE_CONTENT%/);
  }
});
