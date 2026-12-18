// Run on a Behance project page (behance.net/gallery/...), in the browser: returns the project as
// JSON in the shape scripts/behance-sync.mjs reads. In DevTools, `copy(<this script>)` puts it on the
// clipboard. Save it as .behance-cache/pages/<project id>.json, then run
// `npm run behance:sync -- --from-pages`. Image URLs keep the CDN host off ("cdn:") to stay short.
// Text comes out as plain text; links keep only their address, without any query string.
(() => {
  const state = JSON.parse(document.getElementById('beconfig-store_state').textContent);
  const p = state.project.project;
  const CDN = 'https://mir-s3-cdn-cf.behance.net/';
  const short = (u) => (u && u.startsWith(CDN) ? `cdn:${u.slice(CDN.length)}` : u);
  // The uploaded file ("source" or "original"), else the widest non-WebP rendition.
  const best = (list = []) => {
    const full = list.find((a) => /\/(source|original)\//.test(a.url) && a.type !== 'WEBP');
    if (full) return short(full.url);
    const widest = list.filter((a) => a.type !== 'WEBP').sort((a, b) => (b.width || 0) - (a.width || 0))[0];
    return short(widest?.url);
  };
  const plain = (html) => {
    const withBreaks = String(html).replace(/<br\s*\/?>/gi, '\n').replace(/<\/(div|p|li|h\d)>/gi, '\n');
    const doc = new DOMParser().parseFromString(withBreaks, 'text/html');
    return (doc.body.textContent || '').replace(/\u00a0/g, ' ').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
  };
  const links = (html) =>
    Array.from(new DOMParser().parseFromString(String(html), 'text/html').querySelectorAll('a[href]'))
      .map((a) => {
        try {
          const u = new URL(a.getAttribute('href'), location.href);
          return u.origin + u.pathname;
        } catch {
          return null;
        }
      })
      .filter(Boolean);
  const image = (m) => ({
    sizes: { original: best(m.imageSizes?.allAvailable) || short(m.src) },
    caption_plain: m.caption ? plain(m.caption) : undefined,
    alt: m.altText || undefined,
  });
  const modules = (p.modules || []).map((m) => {
    switch (m.__typename) {
      case 'ImageModule': return { type: 'image', ...image(m) };
      case 'TextModule': return { type: 'text', text: plain(m.text), links: links(m.text) };
      case 'MediaCollectionModule': return { type: 'media_collection', components: (m.components || []).map(image) };
      default: return { type: String(m.__typename || 'other').replace(/Module$/, '').toLowerCase() };
    }
  });
  return JSON.stringify({
    id: p.id,
    name: p.name,
    url: p.url,
    published_on: p.publishedOn,
    description: p.description ? plain(p.description) : undefined,
    tags: (p.tags || []).map((t) => t.title || t),
    tools: (p.tools || []).map((t) => ({ title: t.title })),
    stats: { views: p.stats?.views?.all, appreciations: p.stats?.appreciations?.all, comments: p.stats?.comments?.all },
    covers: { original: best(p.covers?.allAvailable) },
    owners: (p.owners || []).map((o) => ({ name: o.displayName, username: o.username })),
    license: p.license?.license,
    modules,
  });
})();
