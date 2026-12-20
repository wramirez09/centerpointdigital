import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import SiteShell from '@/components/SiteShell/SiteShell';
import Breadcrumbs from '@/components/Breadcrumbs/Breadcrumbs';
import CtaBand from '@/components/CtaBand/CtaBand';
import StatNum, { cap } from '@/components/StatNum/StatNum';
import { Arrow, QuoteMark } from '@/components/Icons/Icons';
import { pageMeta } from '@/components/seo';
import { SITE } from '@/components/site';
import PROJECTS from '../projects';
import ProjectGallery from './ProjectGallery';
import HeroImage from './HeroImage';
import BeforeAfter from './BeforeAfter';
import Highlights from './Highlights';
import styles from './centerpointProject.module.css';

export async function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return {};
  return pageMeta({
    title: `${project.name} | CenterPoint Digital`,
    description: project.overview.sidebar,
    path: `/work/${slug}`,
  });
}

/** "8 weeks" → "An 8-week process built for". */
function processLead(timeline?: string) {
  if (!timeline) return 'A process built for';
  const m = timeline.match(/^(\d+)\s+(day|week|month)s?$/i);
  const span = m ? `${m[1]}-${m[2].toLowerCase()}` : timeline;
  return `${/^(8|11|18)\b|^[aeiou]/i.test(span) ? 'An' : 'A'} ${span} process built for`;
}

const unquote = (q: string) => q.trim().replace(/^["“]|["”]$/g, '');

function TwoCol({ id, label, sidebar, heading, body }: {
  id: string; label: string; sidebar?: string; heading: string; body: string[];
}) {
  return (
    <section aria-labelledby={id} className="cp-section">
      <div className="cp-container cp-two cp-reveal">
        <div>
          <p className="cp-eyebrow">{label}</p>
          {sidebar && <p className="cp-small" style={{ marginTop: 16, fontSize: 15 }}>{sidebar}</p>}
        </div>
        <div>
          <h2 id={id} className="cp-h2 cp-h2-sm">{heading}</h2>
          {body.map((p, i) => <p key={i} className="cp-text">{p}</p>)}
        </div>
      </div>
    </section>
  );
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  const {
    name, title, tag, client, year, timeline, services, status, imgBg, imgSrc, heroImgSrc, heroImgAlt, heroPages,
    results, overview, highlights, comparisons, gallery, challenge, process, testimonial, nextProject,
  } = project;
  const heroSrc = heroImgSrc ?? imgSrc;
  const next = nextProject && PROJECTS.find((p) => p.slug === nextProject.slug);
  const meta = ([['Client', client], ['Year', year], ['Timeline', timeline]] as const).filter(([, v]) => v);

  return (
    <SiteShell pageKey={slug}>
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Work', href: '/work' }, { label: name }]} />

      {/* ── HERO ── */}
      <section aria-labelledby="case-title" className={styles.hero}>
        <div className="cp-container">
          <div className={styles.heroTop}>
            <p className="cp-eyebrow">{tag}</p>
            {status && <span className="cp-pill">{status}</span>}
          </div>
          <div className={styles.heroRow}>
            <h1 id="case-title" className="cp-h1 cp-h1-case">
              {title.slice(0, -1).map((line) => <span key={line}>{line}<br /></span>)}
              <span className={title.length > 1 ? 'cp-tail' : undefined}>{title[title.length - 1]}</span>
            </h1>
            <dl className={styles.meta}>
              {meta.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
          </div>
          <div className={styles.services}>
            <span className={styles.label}>Services</span>
            <ul className="cp-chips" aria-label="Services">
              {services.map((x) => <li key={x} className="cp-chip">{x}</li>)}
            </ul>
          </div>
          {heroSrc && (
            <div className={`${styles.heroFrame} cp-par`} style={{ background: imgBg }}>
              <HeroImage src={heroSrc} alt={heroImgAlt} gallery={gallery} pages={heroPages} highlights={highlights?.items} />
            </div>
          )}
        </div>
      </section>

      {/* ── RESULTS ── */}
      {results && results.length > 0 && (
        <section aria-label="Results" className={`cp-band ${styles.resultsBand}`}>
          <div className={`cp-container cp-stats${results.length === 5 ? ' cp-stats5' : ''}`}>
            {results.map((r) => (
              <div key={r.lbl} className="cp-reveal">
                <p className="cp-stat cp-stat-md"><StatNum num={r.num} /></p>
                <p className={styles.resultLabel}>{cap(r.lbl)}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <TwoCol id="ov-title" label="Overview" sidebar={overview.sidebar} heading={overview.heading} body={overview.body} />

      {/* ── EARLY CTA: most visitors read one or two pages, so don't make them reach the bottom ── */}
      <section aria-labelledby="early-cta-title" className={styles.earlyCta}>
        <div className={`cp-container ${styles.earlyCtaInner}`}>
          <div>
            <h2 id="early-cta-title" className={styles.earlyCtaTitle}>Want something like this?</h2>
            <p className={styles.earlyCtaText}>Tell us what you’re building. We reply within one business day.</p>
          </div>
          <div className={styles.earlyCtaActions}>
            <Link href="/contact" className="cp-btn cp-lift cp-arrow">Start a project <Arrow /></Link>
            <a href={SITE.tel} className="cp-underline">or call {SITE.phone}</a>
          </div>
        </div>
      </section>

      {/* ── HIGHLIGHTS ── */}
      {highlights && highlights.items.length > 0 && (
        <section aria-labelledby="hl-title" className="cp-section cp-band">
          <div className="cp-container">
            <p className="cp-eyebrow">{highlights.label}</p>
            <h2 id="hl-title" className="cp-h2 cp-measure" style={{ marginBottom: 56 }}>{highlights.heading}</h2>
            <Highlights highlights={highlights.items} />
          </div>
        </section>
      )}

      {/* ── BEFORE / AFTER ── */}
      {comparisons && comparisons.length > 0 && (
        <section aria-labelledby="ba-title" className="cp-section">
          <div className="cp-container">
            <p className="cp-eyebrow">Before &amp; after</p>
            <h2 id="ba-title" className="cp-h2">What changed, <span className="cp-tail">page by page.</span></h2>
            <BeforeAfter comparisons={comparisons} />
          </div>
        </section>
      )}

      {/* ── GALLERY ── */}
      {gallery.length > 0 && (
        <section aria-labelledby="gal-title" className="cp-section cp-band">
          <div className="cp-container">
            <p className="cp-eyebrow">Screens</p>
            <h2 id="gal-title" className="cp-h2" style={{ marginBottom: 48 }}>Inside {name}.</h2>
            <ProjectGallery gallery={gallery} />
          </div>
        </section>
      )}

      {challenge && (
        <TwoCol id="ch-title" label="The challenge" sidebar={challenge.sidebar} heading={challenge.heading} body={challenge.body} />
      )}

      {/* ── PROCESS ── */}
      {process && process.length > 0 && (
        <section aria-labelledby="proc-title" className={`cp-section${challenge ? '' : ' cp-band'}`}>
          <div className="cp-container">
            <p className="cp-eyebrow">How we worked</p>
            <h2 id="proc-title" className="cp-h2 cp-measure" style={{ marginBottom: 48 }}>
              {processLead(timeline)} <span className="cp-tail">speed and quality.</span>
            </h2>
            <ol className="cp-g4">
              {process.map((st) => (
                <li key={st.title} className={`cp-step cp-reveal ${challenge ? 'cp-card' : 'cp-card-paper'}`}>
                  <span className={`cp-pill${challenge ? ' cp-pill-paper' : ''}`}>{st.period}</span>
                  <h3 className="cp-h3">{st.title}</h3>
                  <p className="cp-p">{st.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* ── TESTIMONIAL ── */}
      {testimonial && (
        <section aria-label="Client testimonial" className="cp-section cp-dark">
          <figure className="cp-reveal" style={{ maxWidth: 900, margin: '0 auto', color: 'var(--cp-paper)' }}>
            <QuoteMark />
            <blockquote style={{ margin: '28px 0 0', fontSize: 'clamp(24px, 2.8vw, 34px)', lineHeight: 1.4, fontWeight: 500, letterSpacing: '-0.015em' }}>
              {unquote(testimonial.quote)}
            </blockquote>
            <figcaption style={{ marginTop: 32, paddingTop: 20, borderTop: '1px solid rgba(255, 255, 255, 0.12)' }}>
              <div style={{ fontSize: 16, lineHeight: 1.4, fontWeight: 700, color: '#fff' }}>{testimonial.name}</div>
              <div className="cp-small" style={{ marginTop: 2 }}>{testimonial.role} · {testimonial.company}</div>
            </figcaption>
          </figure>
        </section>
      )}

      {/* ── NEXT PROJECT ── */}
      {nextProject && next && (
        <section aria-labelledby="next-title" className="cp-section">
          <div className="cp-container">
            <p className="cp-eyebrow">Next project</p>
            <article className="cp-feature cp-card-link cp-lift cp-zoom cp-arrow cp-reveal" style={{ marginTop: 24 }}>
              <div className="cp-feature-media cp-par" style={{ flexBasis: 520, minHeight: 340, background: next.imgBg }}>
                {next.imgSrc && (
                  <Image src={next.imgSrc} alt={next.imgLabel} fill sizes="(max-width: 1000px) 100vw, 640px"
                    style={{ objectFit: 'cover', objectPosition: 'center top' }} />
                )}
              </div>
              <div className="cp-feature-body" style={{ flexBasis: 400, padding: 40 }}>
                <p className="cp-meta">{nextProject.tag}</p>
                <h2 id="next-title" className="cp-h3-card" style={{ marginTop: 12 }}>
                  <Link href={`/work/${next.slug}`} className="cp-stretch">{nextProject.title.replace(/\n/g, ' ')}</Link>
                </h2>
                <p className="cp-p" style={{ marginTop: 12 }}>{nextProject.desc}</p>
                <span className="cp-link" style={{ marginTop: 'auto', paddingTop: 24, minHeight: 0 }} aria-hidden="true">
                  View project <Arrow />
                </span>
              </div>
            </article>
          </div>
        </section>
      )}

      <CtaBand lead="Want results" tail="like these?" text="Book a free 30-minute call and let’s talk about what you’re building." />
    </SiteShell>
  );
}
