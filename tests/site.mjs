import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { parse } from 'node-html-parser';

const walk = (dir) => readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? walk(join(dir, f)) : [join(dir, f)]));

/** Load a built site. `base` is the path prefix it was built with. */
export function loadSite(dir, base = '') {
  const files = walk(dir);
  const pages = files.filter((f) => f.endsWith('.html')).map((f) => {
    const html = readFileSync(f, 'utf8');
    const url = `${base}/${relative(dir, f)}`.replace(/index\.html$/, '');
    return { file: f, url, html, dom: parse(html, { blockTextElements: { script: true, style: true, pre: true } }) };
  });
  const page = (path) => pages.find((p) => p.url === `${base}/${path}`);
  /** True when an internal path resolves to a file GitHub Pages would serve. */
  const resolves = (pathname) => {
    if (!pathname.startsWith(`${base}/`)) return false;
    const f = join(dir, decodeURIComponent(pathname.slice(base.length)));
    return pathname.endsWith('/') ? existsSync(join(f, 'index.html')) : existsSync(f) && statSync(f).isFile();
  };
  return { dir, base, files, pages, page, resolves };
}

export const links = (dom, sel = 'a[href]') => dom.querySelectorAll(sel).map((a) => ({ href: a.getAttribute('href'), text: a.text.trim() }));
