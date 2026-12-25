/** In Markdown: "# Heading" becomes h2 (the page title is the h1), and links to /pages get the site's base. */
export function rehypePost({ base = '' } = {}) {
  const visit = (node) => {
    const m = /^h([1-5])$/.exec(node.tagName ?? '');
    if (m) node.tagName = `h${Number(m[1]) + 1}`;
    for (const key of ['href', 'src']) {
      const v = node.properties?.[key];
      if (base && typeof v === 'string' && /^\/(?!\/)/.test(v) && !v.startsWith(`${base}/`)) node.properties[key] = base + v;
    }
    node.children?.forEach(visit);
  };
  return visit;
}
