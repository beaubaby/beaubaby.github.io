// Lists what is still missing before the site counts as finished (spec.md sections 6 and 9).
import { BASE } from '../site.config.mjs';
import { links, loadSite } from './site.mjs';

const site = loadSite('dist', BASE);
const home = site.page('').dom;
const contact = site.page('contact/').dom;
const posts = site.pages.filter((p) => /^\/blog\/[^/]+\/$/.test(p.url.slice(BASE.length)));
const moved = posts.find((p) => p.dom.querySelector('a[data-original]'));
const checks = [
  ['View CV on Home: add public/files/cv.pdf', links(home, 'main a').some((l) => l.text === 'View CV')],
  ['Email address: set SITE.email in src/config.ts', links(contact).some((l) => l.href.startsWith('mailto:'))],
  ['Donate: set SITE.donateUrl in src/config.ts', links(home).some((l) => l.text === 'Donate')],
  ['Medium article: publish it with originalUrl, 2 images and 4 code blocks', Boolean(moved && moved.dom.querySelectorAll('.prose img').length >= 2 && moved.dom.querySelectorAll('.prose pre').length >= 4)],
];
for (const [name, ok] of checks) console.log(`${ok ? 'ready  ' : 'MISSING'} ${name}`);
console.log('By hand: one real donation reaches the account; every social link opens the right profile.');
process.exit(checks.every(([, ok]) => ok) ? 0 : 1);
