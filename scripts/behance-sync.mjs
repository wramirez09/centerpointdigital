#!/usr/bin/env node
// Pull the earlier agency projects' images and details from Behance into the site.
//
//   npm run behance:sync -- --from-pages   read project pages saved in .behance-cache/pages/ (no key needed)
//   npm run behance:sync                   read the Behance API v2 instead (needs BEHANCE_API_KEY)
//   … -- --write                           also save images and src/app/work/agencyWork.behance.json
//   … -- --only=<slug>                     one project (a slug from src/app/work/agencyWork.ts)
//   … -- --refresh                         API only: ignore cached responses in .behance-cache/
//
// Saved pages: run scripts/behance-extract.js in the browser on each project page and save what it
// returns as .behance-cache/pages/<project id>.json (--from-pages=<dir> reads another folder).
// API: set BEHANCE_API_KEY (sent as client_id) in .env.behance, which git ignores. BEHANCE_USER
// defaults to wramirez09. Either way, only this script talks to Behance: the site never does.
// Without --write nothing changes. With it, an image already in public/ is replaced only by a larger one.

import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { mkdir, readdir, readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const API = (process.env.BEHANCE_API_BASE || 'https://api.behance.net/v2').replace(/\/$/, '');
const KEY = process.env.BEHANCE_API_KEY?.trim();
const USER = process.env.BEHANCE_USER?.trim() || 'wramirez09';

const args = process.argv.slice(2);
const WRITE = args.includes('--write');
const REFRESH = args.includes('--refresh');
const ONLY = args.find((a) => a.startsWith('--only='))?.slice('--only='.length);
const FROM_PAGES = args.find((a) => a === '--from-pages' || a.startsWith('--from-pages='));

const CACHE_DIR = path.join(ROOT, '.behance-cache');
const PAGES_DIR = FROM_PAGES?.includes('=') ? path.resolve(ROOT, FROM_PAGES.slice(FROM_PAGES.indexOf('=') + 1)) : path.join(CACHE_DIR, 'pages');
const CDN = 'https://mir-s3-cdn-cf.behance.net/';   // saved pages write it as "cdn:"
const CACHE_HOURS = 1;            // the API is rate-limited per key, so reruns reuse recent responses
const PAUSE_MS = 1000;            // between API calls
const IMG_DIR = path.join(ROOT, 'public/images/projects/agency');
const IMG_URL = '/images/projects/agency';
const MAX_WIDTH = 2000;           // larger sources are scaled down
const LIST_FILE = path.join(ROOT, 'src/app/work/agencyWork.ts');
const OUT_FILE = path.join(ROOT, 'src/app/work/agencyWork.behance.json');

// Largest first. Behance names its renditions by width; 'original' is the uploaded file.
const SIZE_KEYS = ['original', 'max_3840', 'fs', 'max_1920', 'max_1400', '1400', 'max_1240', 'max_1200', 'disp', '808', '404'];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const log = (...a) => console.log(...a);

function fail(message) {
  console.error(`\n${message}\n`);
  process.exit(1);
}

/* ── API ─────────────────────────────────────────────────────────────────── */

async function api(endpoint, params = {}) {
  const query = new URLSearchParams(params).toString();
  const cacheFile = path.join(CACHE_DIR, `${endpoint.replace(/\W+/g, '_')}${query ? `_${query.replace(/\W+/g, '_')}` : ''}.json`);
  if (!REFRESH && existsSync(cacheFile)) {
    const age = Date.now() - (await stat(cacheFile)).mtimeMs;
    if (age < CACHE_HOURS * 3600e3) return JSON.parse(await readFile(cacheFile, 'utf8'));
  }

  const url = new URL(API + endpoint);
  url.searchParams.set('client_id', KEY);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, String(v));

  for (let attempt = 1; ; attempt++) {
    const res = await fetch(url, { headers: { accept: 'application/json' } });
    const body = await res.json().catch(() => ({}));
    if (res.status === 429 && attempt < 4) {          // rate limited: back off and retry
      log(`  rate limited, waiting ${attempt * 30}s…`);
      await sleep(attempt * 30e3);
      continue;
    }
    if (!res.ok || body.valid === 0) {
      // Never print the URL: it carries the key.
      const why = body.messages?.map((m) => m.message).join('; ') || res.statusText;
      throw new Error(`Behance answered ${res.status} for ${endpoint}: ${why}`);
    }
    await mkdir(CACHE_DIR, { recursive: true });
    await writeFile(cacheFile, JSON.stringify(body, null, 2));
    await sleep(PAUSE_MS);
    return body;
  }
}

async function userProjects() {
  const all = [];
  for (let page = 1; page <= 20; page++) {
    const { projects = [] } = await api(`/users/${encodeURIComponent(USER)}/projects`, { page });
    all.push(...projects);
    if (projects.length === 0) break;
  }
  return all;
}

/* ── Saved pages ─────────────────────────────────────────────────────────── */

const fromCdn = (u) => (typeof u === 'string' && u.startsWith('cdn:') ? CDN + u.slice(4) : u);
const expandSizes = (sizes = {}) => Object.fromEntries(Object.entries(sizes).map(([k, v]) => [k, fromCdn(v)]));

/** Projects saved by scripts/behance-extract.js, in the API's shape with full image URLs. */
async function savedPages() {
  if (!existsSync(PAGES_DIR)) {
    fail(`No saved pages in ${path.relative(ROOT, PAGES_DIR)}/. Run scripts/behance-extract.js on each project page and save its output there as <project id>.json.`);
  }
  const files = (await readdir(PAGES_DIR)).filter((f) => /^\d+\.json$/.test(f)).sort();
  const pages = [];
  for (const f of files) {
    const p = JSON.parse(await readFile(path.join(PAGES_DIR, f), 'utf8'));
    pages.push({
      ...p,
      covers: expandSizes(p.covers),
      modules: (p.modules ?? []).map((m) => ({
        ...m,
        ...(m.sizes ? { sizes: expandSizes(m.sizes) } : {}),
        ...(m.components ? { components: m.components.map((c) => ({ ...c, sizes: expandSizes(c.sizes) })) } : {}),
      })),
    });
  }
  return pages;
}

/* ── Mapping ─────────────────────────────────────────────────────────────── */

/** The projects the site lists, from agencyWork.ts: slug and Behance project id. */
async function siteProjects() {
  const src = await readFile(LIST_FILE, 'utf8');
  const re = /slug: '([^']+)'[^\n]*?behanceUrl: 'https:\/\/www\.behance\.net\/gallery\/(\d+)\//g;
  return [...src.matchAll(re)].map((m) => ({ slug: m[1], id: Number(m[2]) }));
}

const bestUrl = (sizes = {}, fallback = null) => {
  for (const k of SIZE_KEYS) if (sizes[k]) return sizes[k];
  const numeric = Object.keys(sizes).filter((k) => /^\d+$/.test(k)).sort((a, b) => b - a);
  return numeric.length ? sizes[numeric[0]] : fallback;
};

const plain = (html = '') =>
  html.replace(/<br\s*\/?>/gi, '\n').replace(/<\/(p|div|h\d|li)>/gi, '\n').replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\n{3,}/g, '\n\n').trim();

const isoDate = (unix) => (unix ? new Date(unix * 1000).toISOString().slice(0, 10) : undefined);

/** A text block made only of "Label: value" lines (Agency, Client, Role…) becomes credits. */
const CREDIT_LINE = /^([A-Z][A-Za-z ]{1,19}):\s*(\S.*)$/;
function creditsIn(text) {
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
  if (!lines.length || !lines.every((l) => CREDIT_LINE.test(l))) return null;
  return lines.map((l) => {
    const [, label, value] = l.match(CREDIT_LINE);
    return { label: label.trim(), value: value.trim() };
  });
}

const ownersOf = (p) =>
  (p.owners ?? []).map((o) => ({
    name: o.name ?? o.display_name ?? [o.first_name, o.last_name].filter(Boolean).join(' '),
    username: o.username,
  })).filter((o) => o.name || o.username);

/** Image and text blocks in Behance's order. Embeds (video and the like) are counted, not copied. */
function blocksOf(project) {
  const blocks = [];
  let embeds = 0;
  for (const m of project.modules ?? []) {
    const parts = m.type === 'media_collection' ? (m.components ?? []) : [m];
    for (const c of parts) {
      if (m.type === 'image' || m.type === 'media_collection') {
        const url = bestUrl(c.sizes, c.src);
        if (url) blocks.push({ type: 'image', url, caption: plain(c.caption_plain || c.caption || '') || undefined });
      } else if (m.type === 'text') {
        const text = plain(c.text_plain || c.text || '');
        if (text) blocks.push({ type: 'text', text });
      } else {
        embeds++;
      }
    }
  }
  return { blocks, embeds };
}

/* ── Images ──────────────────────────────────────────────────────────────── */

const SPACER = 40;   // Behance pages carry tiny spacer images (one here is 6×2): anything this small on a side is skipped

/** Download and convert to WebP, no wider than MAX_WIDTH. Null for a spacer image. */
async function loadImage(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`image ${res.status}: ${url}`);
  const input = Buffer.from(await res.arrayBuffer());
  const meta = await sharp(input, { failOn: 'none' }).metadata();
  if (Math.min(meta.width ?? 0, meta.pageHeight ?? meta.height ?? 0) < SPACER) return null;
  const { data, info } = await sharp(input, { animated: true, failOn: 'none' })
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toBuffer({ resolveWithObject: true });
  return { data, width: info.width, height: info.pageHeight ?? info.height };
}

/** Save the image unless the file there is identical or already as wide. Returns the dimensions of what is on disk. */
async function storeImage(img, file) {
  if (existsSync(file)) {
    const current = await readFile(file);
    const meta = await sharp(current).metadata();
    const same = createHash('sha1').update(current).digest('hex') === createHash('sha1').update(img.data).digest('hex');
    if (same || (meta.width ?? 0) >= img.width) {
      return { width: meta.width, height: meta.pageHeight ?? meta.height, changed: false };
    }
  }
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, img.data);
  return { width: img.width, height: img.height, changed: true };
}

/* ── Run ─────────────────────────────────────────────────────────────────── */

async function main() {
  if (!FROM_PAGES && !KEY) {
    fail('BEHANCE_API_KEY is not set. Put it in .env.behance (see .env.behance.example), or read saved pages with --from-pages.');
  }
  const source = FROM_PAGES ? `saved pages in ${path.relative(ROOT, PAGES_DIR)}/` : `the Behance API (user ${USER})`;
  log(`Reading ${source} · ${WRITE ? 'writing changes' : 'dry run (add --write to save)'}`);

  const listed = (await siteProjects()).filter((p) => !ONLY || p.slug === ONLY);
  if (listed.length === 0) fail(ONLY ? `No project with slug "${ONLY}" in agencyWork.ts.` : 'No projects found in agencyWork.ts.');

  const onBehance = FROM_PAGES ? await savedPages() : await userProjects();
  const byId = new Map(onBehance.map((p) => [Number(p.id), p]));
  log(`${FROM_PAGES ? 'Saved pages' : 'Behance'}: ${onBehance.length} projects; the site shows ${listed.length}.\n`);

  const previous = existsSync(OUT_FILE) ? JSON.parse(await readFile(OUT_FILE, 'utf8')) : {};
  const out = { syncedAt: new Date().toISOString(), user: USER, projects: { ...(previous.projects ?? {}) } };
  const missing = [];

  for (const { slug, id } of listed) {
    let p;
    if (FROM_PAGES) {
      p = byId.get(id);
      if (!p) {
        log(`! ${slug}: no saved page for project ${id}; skipped`);
        missing.push(slug);
        continue;
      }
    } else {
      if (!byId.has(id)) log(`! ${slug}: project ${id} is not in ${USER}'s public project list; trying it directly`);
      ({ project: p } = await api(`/projects/${id}`));
    }

    const { blocks, embeds } = blocksOf(p);
    const images = blocks.filter((b) => b.type === 'image');
    const coverUrl = bestUrl(p.covers);
    const owners = ownersOf(p);
    const coOwners = owners.filter((o) => o.username !== USER);
    const credits = blocks.flatMap((b) => (b.type === 'text' ? creditsIn(b.text) ?? [] : []));
    const tags = (p.tags ?? []).map((t) => String(t).trim()).filter(Boolean);
    const description = p.description ? plain(p.description) : undefined;

    log(`• ${slug} — ${p.name} (${isoDate(p.published_on) ?? 'no date'})`);
    log(`    ${images.length} images, ${blocks.length - images.length} text blocks${embeds ? `, ${embeds} embeds skipped` : ''}`);
    log(`    tools: ${(p.tools ?? []).map((t) => t.title).join(', ') || '—'} · tags: ${tags.join(', ') || '—'}`);
    if (credits.length) log(`    credits: ${credits.map((c) => `${c.label}: ${c.value}`).join(' · ')}`);
    if (coOwners.length) log(`    co-owners: ${coOwners.map((o) => `${o.name} (${o.username})`).join(', ')}`);
    if (description) log(`    description: ${description.slice(0, 90)}${description.length > 90 ? '…' : ''}`);

    if (!WRITE) continue;

    let changed = 0;
    let cover;
    const loadedCover = coverUrl ? await loadImage(coverUrl) : null;
    if (loadedCover) {
      const c = await storeImage(loadedCover, path.join(IMG_DIR, `${slug}.webp`));
      cover = { src: `${IMG_URL}/${slug}.webp`, width: c.width, height: c.height };
      changed += c.changed ? 1 : 0;
    }
    const saved = [];
    let n = 0;
    let spacers = 0;
    for (const b of blocks) {
      if (b.type === 'text') {
        // Credit lines are kept as credits, and a text block that only repeats the title is dropped.
        if (!creditsIn(b.text) && b.text.trim().toLowerCase() !== String(p.name).trim().toLowerCase()) saved.push(b);
        continue;
      }
      const loaded = await loadImage(b.url);
      if (!loaded) { spacers++; continue; }
      const name = `${String(++n).padStart(2, '0')}.webp`;
      const img = await storeImage(loaded, path.join(IMG_DIR, slug, name));
      changed += img.changed ? 1 : 0;
      saved.push({ type: 'image', src: `${IMG_URL}/${slug}/${name}`, width: img.width, height: img.height, ...(b.caption ? { caption: b.caption } : {}) });
    }
    const dir = path.join(IMG_DIR, slug);
    const extra = existsSync(dir) ? (await readdir(dir)).filter((f) => /^\d+\.webp$/.test(f) && Number.parseInt(f, 10) > n) : [];
    log(`    saved: ${changed} image file${changed === 1 ? '' : 's'} new or larger${spacers ? ` · ${spacers} spacer image${spacers === 1 ? '' : 's'} skipped` : ''}`);
    if (extra.length) log(`    ! ${path.relative(ROOT, dir)}/ also has ${extra.join(', ')}, which Behance no longer shows (left in place)`);

    out.projects[slug] = {
      id: Number(p.id),
      url: p.url,
      name: String(p.name).trim(),
      publishedOn: isoDate(p.published_on),
      fields: p.fields ?? [],
      tags,
      tools: (p.tools ?? []).map((t) => t.title).filter(Boolean),
      description,
      credits,
      owners,
      license: p.license ?? p.copyright?.license ?? undefined,
      stats: p.stats ? { views: p.stats.views, appreciations: p.stats.appreciations, comments: p.stats.comments } : undefined,
      cover,
      blocks: saved,
    };
  }

  const siteIds = new Set((await siteProjects()).map((p) => p.id));
  const notOnSite = onBehance.filter((p) => !siteIds.has(Number(p.id)));
  if (notOnSite.length) {
    log(`\nOn Behance but not on the site (${notOnSite.length}):`);
    for (const p of notOnSite) log(`  - ${p.name} (${isoDate(p.published_on) ?? '?'}) ${p.url}`);
  }
  if (missing.length) log(`\nNo saved page for: ${missing.join(', ')}`);

  if (WRITE) {
    await writeFile(OUT_FILE, `${JSON.stringify(out, null, 2)}\n`);
    log(`\nWrote ${path.relative(ROOT, OUT_FILE)}`);
  }
}

main().catch((err) => fail(err.message));
