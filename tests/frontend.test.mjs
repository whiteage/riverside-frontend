import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

const output = new URL('../out/', import.meta.url);
const file = path => new URL('.' + path + (path.endsWith('/') ? 'index.html' : ''), output);
const read = path => readFileSync(file(path), 'utf8');
const pages = [...read('/sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m => new URL(m[1]).pathname);

test('All public pages and local assets are exported', () => {
  assert.equal(new Set(pages).size, 100);
  const local = new Set();
  for (const path of pages) {
    const html = read(path);
    assert.match(html, /<main id="main"/);
    const prefix = path.match(/^\/(?:(?:zh|de|en)\/)?/)[0];
    assert.ok(html.includes('href="' + prefix + 'certificates/"'), path);
    for (const [, url] of html.matchAll(/ (?:href|poster|src)="(\/[^"]*)"/g)) {
      local.add(new URL(url, 'https://localhost').pathname);
    }
  }
  for (const path of local) assert.ok(existsSync(file(path)), path);
  for (const path of ['/admin/', '/api/', '/cms-api/']) assert.ok(!existsSync(file(path)));
});

for (const locale of ['ru', 'en', 'de', 'zh']) {
  test('One empty certificate host for ' + locale, () => {
    const prefix = locale === 'ru' ? '/' : '/' + locale + '/';
    const html = read(prefix + 'certificates/');
    const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)[1].replace(/<!--.*?-->/g, '').trim();
    assert.match(main, /^<div id="tl-certificates" [^>]*><\/div>$/);
    assert.ok(main.includes('data-locale="' + locale + '"'));
    assert.equal(html.match(/id="tl-certificates"/g)?.length, 1);
    assert.ok(!html.includes('travelline-embed.html'));
  });
}
