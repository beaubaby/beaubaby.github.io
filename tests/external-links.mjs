// Criterion 8: fail on external links that are gone. Links inside old articles are reported as GONE but don't stop a deploy.
// Sites that refuse robots are listed to check by hand.
import { BASE } from '../site.config.mjs';
import { links, loadSite } from './site.mjs';

const collect = (sel) => new Set(loadSite('dist', BASE).pages.flatMap((p) => links(p.dom, sel).map((l) => l.href)).filter((h) => /^https?:/.test(h)));
const urls = [...collect('a[href]')];
const inArticles = collect('.prose a[href]');
const results = await Promise.all(urls.map(async (url) => {
  for (let attempt = 0; ; attempt++) {
    try {
      const { status } = await fetch(url, { signal: AbortSignal.timeout(15000), headers: { 'user-agent': 'Mozilla/5.0 (link check)' } });
      return [url, status < 400 ? 'ok' : status === 404 || status === 410 ? 'GONE' : 'check by hand', status];
    } catch (e) {
      if (attempt) return [url, e.cause?.code === 'ENOTFOUND' ? 'GONE' : 'check by hand', e.cause?.code ?? e.name];
    }
  }
}));
for (const [url, verdict, why] of results) console.log(`${verdict} (${why}) ${url}`);
process.exit(results.some(([url, v]) => v === 'GONE' && !inArticles.has(url)) ? 1 : 0);
