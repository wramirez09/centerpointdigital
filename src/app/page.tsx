import Image from 'next/image';
import Link from 'next/link';
import SiteShell from '@/components/SiteShell/SiteShell';
import AgencyLogos from '@/components/AgencyLogos/AgencyLogos';
import ContactForm from '@/components/ContactForm/ContactForm';
import { Arrow, Check, Clock, QuoteMark } from '@/components/Icons/Icons';
import TypedTail from '@/components/TypedTail/TypedTail';
import { jsonLd, pageMeta } from '@/components/seo';
import { SITE } from '@/components/site';
import PROJECTS, { type Project } from './work/projects';
import SERVICES from './services/services';
import s from './home.module.css';

const TITLE = 'CenterPoint Digital | Web Design, Apps & AI Studio in Chicago';
const DESCRIPTION = 'Chicago design and engineering studio building websites, mobile apps and production AI for small businesses. One team, kickoff to launch in about four weeks.';

export const metadata = pageMeta({ title: TITLE, description: DESCRIPTION, path: '/' });

const project = (slug: string) => PROJECTS.find((p) => p.slug === slug)!;
const service = (slug: string) => SERVICES.find((x) => x.slug === slug)!;
const unquote = (q: string) => q.trim().replace(/^["“]|["”]$/g, '');

// The hero's gray ending types these out in turn; the first is the headline's text.
const HERO_TAILS: [string, string, string, string] = [
  'that ship in weeks, not months.',
  'built for production, not demos.',
  'designed and built by one team.',
  'that turn visitors into customers.',
];

const PROBLEMS = [
  { title: 'Timelines that slide for months', body: 'Weekly check-ins turn into monthly ones, and the launch date keeps moving.', fix: 'Most projects ship in weeks — four on average.' },
  { title: 'Templates that look like everyone else', body: 'A theme with your logo on it won’t win the customer comparing three tabs.', fix: 'Custom design, with content written from scratch.' },
  { title: 'AI that never leaves the demo', body: 'A chatbot prototype isn’t something your team or your customers can rely on.', fix: 'Production RAG pipelines, APIs and MCP servers.' },
];

// Bento order: the AI tile spans two rows beside web and mobile.
const TILES = [
  { slug: 'web-design-development', span: 'cp-s-5' },
  { slug: 'mobile-apps', span: 'cp-s-5' },
  { slug: 'ui-ux-design', span: 'cp-s-4' },
  { slug: 'branding-identity', span: 'cp-s-4' },
  { slug: 'seo-digital-marketing', span: 'cp-s-4' },
  { slug: 'social-media-management', span: 'cp-s-4' },
];

const WORK = [
  { slug: 'spotless-carwash', span: 'cp-w-7', aspect: '16 / 9', position: 'left top', meta: 'Next.js, Sanity, Stripe' },
  { slug: 'sterling-foster', span: 'cp-w-5', aspect: '4 / 3', position: 'center top', meta: 'Static site, Cloudflare Pages' },
  { slug: 'one-stop', span: 'cp-w-5', aspect: '4 / 3', position: 'center center', meta: 'Next.js, Tailwind CSS', img: '/images/projects/oneStop/home-redesign.webp' },
];

// The featured case study's two stats on this page (the case study itself lists five).
const FEATURED_STATS = [
  { num: '8wk', lbl: 'concept to production deployment' },
  { num: 'API', lbl: 'public REST API and MCP server on the same engine' },
];

// Earlier agency work shown as thumbnails on the "Before CenterPoint" card.
const ARCHIVE_THUMBS = [
  'unitedhealthcare-microsite',
  'high-fidelity-prototypes-slimjim-com',
  'prep4love-microsite',
  'blackbook-studio',
  'wordpress-development-trisect-digital',
  'who-is-the-7th-man',
];

const ARCHIVE = [
  ['UnitedHealthcare Microsite', '2015'],
  ['SlimJim.com prototypes', '2015'],
  ['Prep4Love Microsite', '2016'],
  ['Blackbook Studio', '2018'],
];

const MORE = [
  { slug: 'notedoctor-ai', meta: 'Web Design & Development · 2025' },
  { slug: 'runaway-cow', meta: 'Spec redesign pitch · 2026' },
  { slug: 'notedoctor-ios', meta: 'Coming soon · iOS app' },
  { slug: 'out-the-door', meta: 'Coming soon · Alexa skill' },
];

const STEPS = [
  { n: 1, when: '30 minutes', title: 'Free discovery call', body: 'We learn about your business, your customers and what a win looks like, then show you exactly how we can help. No commitment, no pressure.' },
  { n: 2, when: 'Before work starts', title: 'Scope and price, agreed up front', body: 'You get a clear scope and price before anything is built. No unnecessary scope, no hidden fees, no surprises.' },
  { n: 3, when: 'About 4 weeks', title: 'Design and build', body: 'Design, content, development and SEO with one team. We move fast without cutting corners, so most projects ship in weeks, not months.' },
  { n: 4, when: 'Ongoing', title: 'Launch, then grow', body: 'The relationship doesn’t end at launch — it starts there. SEO, content and social keep the work compounding.' },
];

const AGENCY_OFFERS = [
  { title: 'White-label AI features', body: 'Copilots, AI search, and interactive apps inside ChatGPT, Claude, and Microsoft 365 Copilot, delivered inside your client’s product under your brand.', note: 'Fixed price per package, so you can mark it up with confidence.' },
  { title: 'Front-end overflow', body: 'React and TypeScript developers when your team is at capacity, by project or by monthly block.', note: 'Senior-level work at wholesale rates.' },
  { title: 'Project rescue', body: 'Slow, broken, or stalled front end? We start with a paid one-day assessment, then fix it on a fixed fee.', note: 'Built for deadlines that can’t move.' },
];

const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: SITE.name,
  url: SITE.url,
  telephone: SITE.telE164,
  image: `${SITE.url}/images/og/centerpoint-og.png`,
  description: DESCRIPTION,
  foundingDate: '2018',
  address: { '@type': 'PostalAddress', addressLocality: SITE.city, addressRegion: SITE.region, addressCountry: 'US' },
  sameAs: [SITE.linkedin],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Services',
    itemListElement: SERVICES.map((x) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: x.name, url: `${SITE.url}/services/${x.slug}` },
    })),
  },
};

function WorkCard({ p, span, aspect, position, meta, img }: { p: Project; span: string; aspect: string; position: string; meta: string; img?: string }) {
  const result = p.results?.[0];
  const unit = result?.num.match(/^(\d+)(wk)$/);
  return (
    <article className={`${span} cp-pcard cp-lift cp-zoom cp-reveal`}>
      <div className="cp-pcard-media cp-par" style={{ aspectRatio: aspect }}>
        <Image src={img ?? p.imgSrc!} alt={p.imgLabel} fill sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 680px"
          style={{ objectFit: 'cover', objectPosition: position }} />
      </div>
      <div className="cp-pcard-body">
        <p className="cp-meta">{p.year} · {meta}</p>
        <h3 className="cp-h3" style={{ marginTop: 8 }}>
          <Link href={`/work/${p.slug}`} className="cp-stretch">{p.name}</Link>
        </h3>
        <p className="cp-p">{p.desc}</p>
        {result && (
          <div style={{ marginTop: 'auto', paddingTop: 20 }}>
            <p className={s.metric}>
              <b>{unit ? <>{unit[1]}<span className="cp-unit">{unit[2]}</span></> : result.num}</b>
              <span>{result.lbl}</span>
            </p>
          </div>
        )}
      </div>
    </article>
  );
}

export default function HomePage() {
  const ai = service('ai-rag-applications');
  const featured = project('notedoctor-prior-auth');
  const quoteBig = project('one-stop').testimonial!;
  const quoteSmall = featured.testimonial!;

  return (
    <SiteShell bookHref="#consult">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(STRUCTURED_DATA)} />

      {/* ── HERO ── */}
      <section aria-labelledby="hero-title" className={s.hero}>
        <div className={`cp-container ${s.heroGrid}`}>
          <div className={s.heroCopy}>
            <p className="cp-eyebrow">Design &amp; engineering studio</p>
            <h1 id="hero-title" className="cp-h1 cp-h1-hero">
              Websites, apps and AI <TypedTail phrases={HERO_TAILS} />
            </h1>
            <p className={`cp-lead ${s.heroLead}`}>
              CenterPoint designs and builds the whole thing — brand, site or app, content, SEO and AI features — so you
              work with one team from kickoff to launch. Our average project goes live in four weeks.
            </p>
            <div className={s.ctas}>
              <a href="#consult" className="cp-btn cp-lift cp-arrow">Book a free 30-min call <Arrow /></a>
              <a href="#work" className="cp-btn-secondary cp-lift">See the work</a>
            </div>
            <div className={s.alt}>
              <span>Prefer to talk? <a href={SITE.tel} className="cp-underline">{SITE.phone}</a></span>
              <a href="#agencies" className="cp-link cp-arrow">Agency? White-label development <Arrow /></a>
            </div>
            <ul className={s.trust}>
              {['5.0 average client rating', 'Reply within one business day', 'No hidden fees'].map((t) => (
                <li key={t}><Check />{t}</li>
              ))}
            </ul>
          </div>
          <div className={s.heroArt}>
            <figure className={`${s.browser} cp-par-back`}>
              <div className={s.browserBar} aria-hidden="true">
                <i /><i /><i />
                <span>1 Stop Property Maintenance · Homepage</span>
              </div>
              <Image src="/images/projects/oneStop/hero-2026.webp" width={1600} height={900} priority className="cp-par-shot"
                sizes="(max-width: 1000px) 100vw, 560px" alt="1 Stop Property Maintenance homepage, designed and built by CenterPoint" />
            </figure>
            {/* The same site on a phone: a capture of its mobile layout, so it repeats the picture above for screen readers. */}
            <div className={`${s.phone} cp-par-front`} aria-hidden="true">
              <div className={s.phoneScreen}>
                <Image src="/images/projects/oneStop/mobile-home-2026.webp" width={780} height={1656} sizes="138px" alt="" />
                <span className={s.phoneNotch} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROOF ── */}
      <section aria-labelledby="proof-title" className={`cp-band ${s.proof}`}>
        <div className="cp-container">
          <h2 id="proof-title" className="cp-eyebrow">Agencies we’ve worked with</h2>
          <AgencyLogos />
          <div className={`cp-stats ${s.stats}`}>
            <div className="cp-reveal">
              <p className="cp-stat">5.0</p>
              <p className="cp-stat-label">Average client rating</p>
            </div>
            <div className="cp-reveal">
              <p className="cp-stat">4<span className="cp-unit">wk</span></p>
              <p className="cp-stat-label">Average time to launch</p>
              <p className="cp-stat-note">Across client projects</p>
            </div>
            <div className="cp-reveal">
              <p className="cp-stat">8<span className="cp-unit">wk</span></p>
              <p className="cp-stat-label">AI product, concept to production</p>
              <p className="cp-stat-note">NoteDoctor.AI prior auth engine</p>
            </div>
            <div className="cp-reveal">
              <p className="cp-stat">A+</p>
              <p className="cp-stat-label">PageSpeed score</p>
              <p className="cp-stat-note">1 Stop Property Maintenance</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROBLEM ── */}
      <section aria-labelledby="problem-title" className={s.problem}>
        <div className="cp-container">
          <div className={`cp-reveal ${s.problemHead}`}>
            <p className="cp-eyebrow">The problem</p>
            <h2 id="problem-title" className="cp-h2">
              Most small businesses don’t need a bigger agency. <span className="cp-tail">They need the thing to actually ship.</span>
            </h2>
          </div>
          <ul className={s.problemList}>
            {PROBLEMS.map((p) => (
              <li key={p.title} className={`cp-reveal ${s.problemRow}`}>
                <div>
                  <h3 className="cp-h3">{p.title}</h3>
                  <p className="cp-p">{p.body}</p>
                </div>
                <div className={s.fix}><Check /><p>{p.fix}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="services" aria-labelledby="services-title" className="cp-section cp-band">
        <div className="cp-container">
          <div className="cp-head-row cp-reveal">
            <div style={{ flex: '1 1 560px', maxWidth: 680 }}>
              <p className="cp-eyebrow">What we do</p>
              <h2 id="services-title" className="cp-h2">One team, from brand to production AI.</h2>
            </div>
            <p className="cp-text" style={{ flex: '0 1 400px', margin: 0 }}>
              Every service is built around one goal: shipping work that drives real growth.
            </p>
          </div>
          <div className="cp-bento">
            <Link href={`/services/${ai.slug}`} className={`cp-s-ai cp-lift cp-zoom cp-arrow cp-reveal cp-on-dark ${s.aiTile}`}>
              <p className="cp-eyebrow cp-eyebrow-dark">{ai.name}</p>
              <h3 className="cp-h3-xl">Custom LLM apps and retrieval pipelines, built for production.</h3>
              <p className="cp-p">RAG pipelines, public APIs and MCP servers that put your engine inside Claude, Cursor and ChatGPT.</p>
              <div style={{ marginTop: 'auto', paddingTop: 32 }}>
                <div className={`${s.aiShot} cp-par`}>
                  <Image src="/images/projects/noteDoctorAi_webApp/assistant-light.webp" alt="NoteDoctor.AI prior authorization assistant"
                    fill sizes="(max-width: 1000px) 100vw, 620px" style={{ objectFit: 'cover', objectPosition: 'right top' }} />
                </div>
                <div className={s.aiFoot}>
                  <span className="cp-meta" style={{ color: 'var(--cp-dark-eyebrow)' }}>Pictured: NoteDoctor.AI prior auth assistant</span>
                  <span className={s.tileLink}>Explore AI &amp; RAG <Arrow /></span>
                </div>
              </div>
            </Link>
            {TILES.map(({ slug, span }) => {
              const x = service(slug);
              return (
                <Link key={slug} href={`/services/${slug}`} className={`${span} cp-card-paper cp-tile cp-lift cp-arrow cp-reveal`}>
                  <h3 className="cp-h3">{x.name}</h3>
                  <p className="cp-p" style={{ marginTop: 10 }}>{x.sub}</p>
                  <span className={`cp-tile-foot ${s.tileLink}`}>Learn more <Arrow /></span>
                </Link>
              );
            })}
            <div className={`cp-s-8 cp-reveal ${s.unsure}`}>
              <div>
                <h3 className="cp-h3-lg" style={{ fontWeight: 800 }}>Not sure what you need?</h3>
                <p className="cp-p">Book a free 30-minute call and we’ll show you exactly where to start.</p>
              </div>
              <a href="#consult" className="cp-btn cp-lift cp-arrow">Book a free call <Arrow /></a>
            </div>
          </div>
        </div>
      </section>

      {/* ── WORK ── */}
      <section id="work" aria-labelledby="work-title" className="cp-section">
        <div className="cp-container">
          <div className="cp-head-row cp-reveal">
            <div>
              <p className="cp-eyebrow">Selected work</p>
              <h2 id="work-title" className="cp-h2">Shipped, and in production.</h2>
            </div>
            <Link href="/work" className="cp-btn-secondary cp-lift cp-arrow">View all work <Arrow /></Link>
          </div>
          <div className="cp-bento">
            <article className={`cp-w-12 cp-feature cp-card-link cp-zoom cp-arrow cp-reveal ${s.featured}`}>
              <div className="cp-feature-media cp-par" style={{ background: featured.imgBg }}>
                <Image src="/images/projects/noteDoctorAi_webApp/app-landing-light.webp" alt="NoteDoctor.AI app landing page" fill
                  sizes="(max-width: 1000px) 100vw, 640px" style={{ objectFit: 'cover', objectPosition: 'center center' }} />
              </div>
              <div className="cp-feature-body">
                <div className="cp-pcard-tags">
                  <span className="cp-tag">{featured.tag}</span>
                  <span className="cp-meta">{featured.year} · Featured case study</span>
                </div>
                <h3 className="cp-h3-card" style={{ marginTop: 24 }}>
                  <Link href={`/work/${featured.slug}`} className="cp-stretch">NoteDoctor.AI —<br />Prior Auth Engine</Link>
                </h3>
                <p className="cp-p" style={{ marginTop: 16 }}>{featured.desc}</p>
                <div className={s.featuredStats}>
                  {FEATURED_STATS.map((r) => (
                    <div key={r.num}>
                      <b>{r.num === '8wk' ? <>8<span className="cp-unit" style={{ fontSize: 22 }}>wk</span></> : r.num}</b>
                      <span>{r.lbl.charAt(0).toUpperCase() + r.lbl.slice(1)}</span>
                    </div>
                  ))}
                </div>
                <span className={`cp-link ${s.tileLink}`} style={{ marginTop: 'auto', paddingTop: 28 }} aria-hidden="true">
                  Read the case study <Arrow />
                </span>
              </div>
            </article>
            {WORK.map((w) => <WorkCard key={w.slug} p={project(w.slug)} {...w} />)}
            <div className={`cp-w-7 cp-card-link cp-lift cp-zoom cp-arrow cp-reveal ${s.archive}`}>
              <p className="cp-eyebrow cp-eyebrow-dark">Before CenterPoint</p>
              <h3 className="cp-h3-xl" style={{ marginTop: 16 }}>Earlier work for agencies and their clients.</h3>
              <p className="cp-p" style={{ marginTop: 12, color: 'var(--cp-dark-body)' }}>Microsites, prototypes and campaign builds, published on Behance.</p>
              <div className={s.archiveThumbs}>
                {ARCHIVE_THUMBS.map((name) => (
                  <div key={name} className={s.archiveThumb}>
                    <Image src={`/images/projects/agency/${name}.webp`} alt="" fill sizes="(max-width: 640px) 30vw, 200px"
                      style={{ objectFit: 'cover', objectPosition: 'center top' }} />
                  </div>
                ))}
              </div>
              <ul className={s.archiveList}>
                {ARCHIVE.map(([name, year]) => <li key={name}><span>{name}</span><span>{year}</span></li>)}
              </ul>
              {/* The whole card opens the agency page: the link stretches over it. */}
              <Link href="/for-agencies" className={`cp-stretch cp-link cp-link-light ${s.archiveLink}`} style={{ marginTop: 'auto', paddingTop: 24 }}>
                Work with us as an agency <Arrow />
              </Link>
            </div>
            <div className={`cp-w-12 cp-card cp-reveal ${s.more}`}>
              <div className={s.moreHead}>
                <p className="cp-eyebrow">More projects</p>
                <Link href="/work" className="cp-link cp-arrow">All {PROJECTS.length} projects <Arrow /></Link>
              </div>
              <ul className="cp-g4" style={{ marginTop: 16 }}>
                {MORE.map(({ slug, meta }) => (
                  <li key={slug}>
                    <Link href={`/work/${slug}`} className={`cp-lift cp-arrow ${s.mini}`}>
                      <span className="cp-meta">{meta}</span>
                      <b>{project(slug).name}</b>
                      <span className={s.tileLink}>View project <Arrow /></span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── CLIENTS ── */}
      <section id="clients" aria-labelledby="clients-title" className="cp-section cp-dark">
        <div className="cp-container">
          <p className="cp-eyebrow">Clients</p>
          <h2 id="clients-title" className="cp-h2" style={{ marginBottom: 48 }}>What our clients say.</h2>
          <div className={s.quotes}>
            <figure className={`cp-panel cp-reveal ${s.quoteBig}`}>
              <QuoteMark />
              <blockquote>{unquote(quoteBig.quote)}</blockquote>
              <figcaption className={s.who}>
                <div className={s.whoRow}>
                  <div>
                    <div className={s.whoName}>{quoteBig.name}</div>
                    <div className={s.whoRole}>{quoteBig.role} · {quoteBig.company}</div>
                  </div>
                  <Link href="/work/one-stop" className="cp-link cp-link-light cp-arrow cp-on-dark">Website project <Arrow /></Link>
                </div>
              </figcaption>
            </figure>
            <div className={s.quoteSide}>
              <figure className={`cp-panel cp-reveal ${s.quoteSm}`}>
                <blockquote>{unquote(quoteSmall.quote)}</blockquote>
                <figcaption className={s.who} style={{ paddingTop: 20 }}>
                  <div className={s.whoName} style={{ fontSize: 15 }}>{quoteSmall.name}</div>
                  <div className={s.whoRole}>{quoteSmall.role} · {quoteSmall.company}</div>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="process" aria-labelledby="process-title" className="cp-section">
        <div className={`cp-container ${s.process}`}>
          <div className="cp-sticky">
            <p className="cp-eyebrow">How it works</p>
            <h2 id="process-title" className="cp-h2">From first call to launch in about four weeks.</h2>
            <p className="cp-text" style={{ maxWidth: 440 }}>No drawn-out discovery phase and no surprises. Here’s exactly what happens after you book.</p>
            <div className="cp-cta-actions" style={{ marginTop: 32 }}>
              <a href="#consult" className="cp-btn cp-lift cp-arrow">Start with step one <Arrow /></a>
              <a href={SITE.tel} className="cp-underline">or call {SITE.phone}</a>
            </div>
          </div>
          <ol className={s.steps}>
            {STEPS.map((st) => (
              <li key={st.n} className="cp-reveal">
                <div className={s.stepHead}>
                  <span className="cp-num">Step {st.n}</span>
                  <span className={s.when}><Clock />{st.when}</span>
                </div>
                <h3 className="cp-h3-lg">{st.title}</h3>
                <p className="cp-p">{st.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── FOR AGENCIES ── */}
      <section id="agencies" aria-labelledby="agencies-title" className="cp-section cp-band">
        <div className={`cp-container ${s.agencies}`}>
          <div className="cp-reveal">
            <p className="cp-eyebrow">For agencies</p>
            <h2 id="agencies-title" className="cp-h2">Your clients want AI. <span className="cp-tail">We build it under your name.</span></h2>
            <p className="cp-text">
              CenterPoint is the white-label development partner for agencies: AI features, extra front-end capacity, and
              rescue for projects in trouble. Your brand, your client, our engineering.
            </p>
            <ul className="cp-checks" style={{ marginTop: 28 }}>
              {['NDA and mutual non-solicit before we see anything', 'Your client owns what we deliver', 'Fixed fees wherever possible'].map((t) => (
                <li key={t} style={{ fontSize: 15 }}><Check />{t}</li>
              ))}
            </ul>
            <div className="cp-cta-actions" style={{ marginTop: 36 }}>
              <Link href="/for-agencies" className="cp-btn cp-lift cp-arrow">How partnering works <Arrow /></Link>
              <a href="#consult" className="cp-underline">Book a partner call</a>
            </div>
          </div>
          <ol className={s.offers}>
            {AGENCY_OFFERS.map((o, i) => (
              <li key={o.title} className="cp-reveal">
                <span className="cp-num">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="cp-h3">{o.title}</h3>
                  <p className="cp-p">{o.body}</p>
                  <p className="cp-small" style={{ marginTop: 10 }}>{o.note}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── CONSULT ── */}
      <section id="consult" aria-labelledby="consult-title" className="cp-section">
        <div className={`cp-container cp-card cp-raised cp-reveal ${s.consult}`} style={{ borderRadius: 22 }}>
          <div className={`cp-dark ${s.consultAside}`}>
            <p className="cp-eyebrow">Let’s talk</p>
            <h2 id="consult-title" className="cp-h2">Tell us what you’re building.</h2>
            <p className="cp-text">We’ll reply within one business day to set up your free 30-minute call — no commitment, no pressure.</p>
            <ul className={s.perks}>
              {['Reply within one business day', 'Scope and price before any work starts', '20% off for new clients'].map((t) => (
                <li key={t}><span><Check className="" size={12} /></span>{t}</li>
              ))}
            </ul>
            <div className={s.callNow}>
              <p className="cp-small">Prefer to talk now?</p>
              <a href={SITE.tel}>{SITE.phone}</a>
            </div>
          </div>
          <div className={s.consultForm}>
            <ContactForm idPrefix="cp" />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
