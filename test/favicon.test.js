import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('official PNG favicon is available for all static pages with correct dimensions', async () => {
  const png = await readFile('dist/favicon.png');
  assert.deepEqual([...png.subarray(0, 8)], [137, 80, 78, 71, 13, 10, 26, 10]);
  assert.equal(png.readUInt32BE(16), 96);
  assert.equal(png.readUInt32BE(20), 96);
  const ico = await readFile('dist/favicon.ico');
  assert.equal(ico.readUInt16LE(0), 0);
  assert.equal(ico.readUInt16LE(2), 1);
  assert.equal(ico.readUInt16LE(4), 4);
  const robots = await readFile('dist/robots.txt', 'utf8');
  assert.match(robots, /User-agent: \*\nAllow: \//);
  for (const path of ['', 'en/', 'ru/', 'pt-br/', 'privacy/', 'soporte/', 'apoyo/']) {
    const html = await readFile(`dist/${path}index.html`, 'utf8');
    const icons = [...html.matchAll(/<link rel="icon"[^>]*>/g)].map(m => m[0]);
    assert.deepEqual(icons, [`<link rel="icon" type="image/png" sizes="96x96" href="${path ? '../' : './'}favicon.png" />`]);
  }
});
