// Numbers in the test names are the acceptance criteria in spec.md section 9.
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { promisify } from 'node:util';
import { parse } from 'node-html-parser';
import { BASE, SITE_ORIGIN } from '../../site.config.mjs';
import { links, loadSite } from '../site.mjs';

const real = loadSite('dist', BASE);
const fix = loadSite('dist-fixture', '/base-check');
const DONATE = 'https://example.com/donate';

test('2 View CV on Home points to a PDF that is in the build', () => {
  const cv = links(fix.page('').dom).find((l) => l.text === 'View CV');
  assert.ok(cv && fix.resolves(cv.href), 'View CV resolves');
  assert.match(cv.href, /\.pdf$/);
});

test('3 Home to the email address takes two clicks', () => {
  const contact = links(fix.page('').dom, 'main a').find((l) => l.text === 'Contact');
  assert.equal(contact.href, '/base-check/contact/');
  const dom = fix.page('contact/').dom;
  assert.ok(links(dom).some((l) => l.href === 'mailto:hello@example.com'));
  assert.equal(dom.querySelector('.email').text, 'hello@example.com', 'address is also readable text');
});

test('4 Donate is in every header and footer and at the end of every post and research note', () => {
  for (const p of fix.pages) {
    assert.equal(links(p.dom, 'header.site a[data-donate]').length, 1, p.url);
    assert.equal(links(p.dom, 'footer a[data-donate]').length, 1, p.url);
    for (const l of links(p.dom, 'a[data-donate]')) assert.equal(l.href, DONATE);
  }
  for (const path of ['blog/thai-tech/', 'blog/travel-one/', 'blog/book/', 'research/note/']) assert.equal(links(fix.page(path).dom, 'article a[data-donate]').length, 1);
});

test('6 no page has a form field (task-list ticks are fine)', () => {
  for (const p of [...real.pages, ...fix.pages]) assert.equal(p.dom.querySelectorAll('input:not([type=checkbox]), form, iframe, textarea').length, 0, p.url);
});

test('7 every internal link and asset resolves, with and without a base path', () => {
  for (const site of [real, fix]) {
    let n = 0;
    for (const p of site.pages) {
      const ids = new Set(p.dom.querySelectorAll('[id]').map((e) => e.id));
      const refs = [
        ...p.dom.querySelectorAll('a[href], link[href]').map((e) => e.getAttribute('href')),
        ...p.dom.querySelectorAll('[src]').map((e) => e.getAttribute('src')),
        ...p.dom.querySelectorAll('[srcset]').flatMap((e) => e.getAttribute('srcset').split(',').map((s) => s.trim().split(' ')[0])),
      ];
      for (const r of refs) {
        if (r.startsWith('#')) { assert.ok(ids.has(decodeURIComponent(r.slice(1))), `${p.url} -> ${r}`); continue; }
        const u = new URL(r, SITE_ORIGIN + p.url);
        if (u.origin !== SITE_ORIGIN) continue;
        if (p.url.endsWith('/404.html') && r.startsWith('https:')) continue;
        n++;
        assert.ok(site.resolves(u.pathname), `${p.url} -> ${r}`);
      }
    }
    assert.ok(n > 20, 'links were checked');
  }
});

test('9 the menu has Tech, Travel, Food and Books under Blog, and Research on its own', () => {
  for (const site of [real, fix]) {
    const dom = site.page('').dom;
    assert.deepEqual(links(dom, 'header.site nav > ul > li > a').map((l) => l.text), ['About', 'Blog', 'Research', 'Contact']);
    const sub = links(dom, 'header.site .sub a').map((l) => l.text);
    // Life joins the menu with its first post. The fixtures have one.
    const life = site === fix || site.page('blog/category/life/') ? ['Life'] : [];
    assert.deepEqual(sub, ['Tech', 'Travel', 'Food', 'Books', ...life]);
    assert.deepEqual(links(site.page('blog/').dom, '.cats a').map((l) => l.text), ['All', ...sub]);
  }
  assert.ok(links(fix.page('about/').dom, 'main a').some((l) => l.href === '/base-check/volunteers/'), 'About links to Volunteers');
});

test('9 every section page has entries or says that it is empty, never both', () => {
  for (const site of [real, fix]) {
    for (const path of ['blog/', 'research/', ...['tech', 'travel', 'food', 'books'].map((c) => `blog/category/${c}/`)]) {
      const dom = site.page(path).dom;
      const entries = dom.querySelectorAll('.posts li').length;
      assert.equal(dom.querySelectorAll('.empty').length, entries ? 0 : 1, path);
    }
  }
  assert.ok(fix.page('blog/category/food/').dom.querySelector('.empty'), 'a category with only a draft counts as empty');
  assert.match(fix.page('blog/category/books/').dom.querySelector('.posts li').text, /Fixture author/);
});

test('research notes stay out of the blog', () => {
  assert.deepEqual(links(fix.page('research/').dom, '.posts a').map((l) => l.href), ['/base-check/research/note/']);
  for (const path of ['', 'blog/']) assert.ok(!links(fix.page(path).dom, '.posts a').some((l) => l.href.includes('/research/')), path);
  assert.equal(fix.page('blog/category/research/'), undefined);
});

test('10 no placeholder text in the real build', () => {
  for (const p of real.pages) {
    // Words such as "todo" or "temp" are normal inside an article, so post text is only checked for the old filler.
    assert.doesNotMatch(p.html, /lorem ipsum|Discover a world of possibilities/i, p.url);
    const copy = parse(p.html);
    for (const e of copy.querySelectorAll('.prose')) e.remove();
    assert.doesNotMatch(copy.text, /\bTODO\b|\bTemp\b/, p.url);
  }
});

test('11 a moved post links to its original and keeps its code and language', () => {
  const dom = fix.page('blog/thai-tech/').dom;
  assert.equal(dom.querySelector('a[data-original]').getAttribute('href'), 'https://example.com/original');
  assert.equal(dom.querySelector('article').getAttribute('lang'), 'th');
  assert.equal(dom.querySelectorAll('.prose pre').length, 1);
  assert.equal(dom.querySelectorAll('.prose img').length, 2);
});

test('11 the Medium article is complete in the real build', () => {
  const dom = real.page('blog/google-cloud-deployment-manager/').dom;
  assert.equal(dom.querySelectorAll('.prose img').length, 2);
  assert.equal(dom.querySelectorAll('.prose pre').length, 4);
  assert.match(dom.querySelector('a[data-original]').getAttribute('href'), /medium\.com/);
});

test('Markdown an author would normally write still builds a correct page', () => {
  const dom = fix.page('blog/thai-tech/').dom;
  assert.ok(dom.querySelector('.prose h2'), '# becomes h2');
  assert.ok(links(dom, '.prose a').some((l) => l.href === '/base-check/about/'), 'a typed link gets the base');
  assert.ok(dom.querySelector('.prose input[type=checkbox]'));
  assert.ok(dom.querySelector('article > img[srcset]'), 'cover is resized');
});

test('every page carries the Figtree typeface, so a first visit shows it at once', () => {
  for (const p of [...real.pages, ...fix.pages]) assert.match(p.html, /Figtree Variable[^}]*url\("?data:font\/woff2;base64,/, p.url);
});

test('15 a draft leaves no trace in the build', () => {
  for (const f of fix.files.filter((f) => /\.(html|xml|js|json)$/.test(f))) assert.doesNotMatch(readFileSync(f, 'utf8'), /HIDDEN-DRAFT|(blog|research)\/hidden/, f);
});

test('posts are newest first and Home shows at most three', () => {
  const dates = fix.page('blog/').dom.querySelectorAll('time').map((t) => t.getAttribute('datetime'));
  assert.deepEqual(dates, [...dates].sort().reverse());
  assert.ok(fix.page('').dom.querySelectorAll('.posts li').length <= 3);
});

test('each page has one h1, a title, a description and alt text', () => {
  for (const p of [...real.pages, ...fix.pages]) {
    assert.equal(p.dom.querySelectorAll('h1').length, 1, p.url);
    assert.ok(p.dom.querySelector('title').text && p.dom.querySelector('meta[name=description]').getAttribute('content'), p.url);
    for (const i of p.dom.querySelectorAll('img')) assert.ok(i.getAttribute('alt'), `${p.url} img alt`);
  }
});

const good = { title: 'x', description: 'x', date: '2025-01-01', category: 'tech', lang: 'en', draft: 'false' };
const bad = {
  'unknown category': { category: 'money' },
  'the old research category': { category: 'research' },
  'a book without its author': { category: 'books' },
  'a book author on another category': { author: 'x' },
  'missing title': { title: undefined },
  'description over 160 characters': { description: 'x'.repeat(161) },
  'cover without alt text': { cover: './c.jpg' },
  'misspelled field': { drafts: 'true' },
};
for (const [name, change] of Object.entries(bad)) {
  test(`the build fails on a post with: ${name}`, async () => {
    const dir = mkdtempSync(join(tmpdir(), 'ps-'));
    try {
      mkdirSync(join(dir, 'content/blog'), { recursive: true });
      const fields = Object.entries({ ...good, ...change }).filter(([, v]) => v !== undefined);
      copyFileSync('src/assets/profile.jpg', join(dir, 'content/blog/c.jpg'));
      writeFileSync(join(dir, 'content/blog/a.md'), `---\n${fields.map(([k, v]) => `${k}: ${v}`).join('\n')}\n---\nx\n`);
      const run = promisify(execFile)('npx', ['astro', 'build', '--outDir', join(dir, 'out')], { env: { ...process.env, PS_CONTENT: join(dir, 'content') } });
      await assert.rejects(run, (e) => /InvalidContentEntryDataError|data does not match/i.test(`${e.stdout}${e.stderr}`));
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
}
