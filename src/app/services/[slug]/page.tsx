import { notFound } from 'next/navigation';
import Link from 'next/link';
import SiteShell from '@/components/SiteShell/SiteShell';
import Breadcrumbs from '@/components/Breadcrumbs/Breadcrumbs';
import CtaBand from '@/components/CtaBand/CtaBand';
import ProjectCard from '@/components/ProjectCard/ProjectCard';
import { Arrow, Check } from '@/components/Icons/Icons';
import { pageMeta } from '@/components/seo';
import SERVICES from '../services';
import { HERO_VISUALS } from './HeroVisual';
import PROJECTS from '../../work/projects';
import s from './service.module.css';

export async function generateStaticParams() {
  return SERVICES.map((x) => ({ slug: x.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = SERVICES.find((x) => x.slug === slug);
  if (!service) return {};
  return pageMeta({
    title: `${service.name} | CenterPoint Digital`,
    description: service.intro,
    path: `/services/${slug}`,
  });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = SERVICES.find((x) => x.slug === slug);
  if (!service) notFound();

  const { num, name, title, intro, bestFor, overview, offerings, process, stack, workSlugs, faqs, listsInOverview } = service;
  const work = workSlugs.map((w) => PROJECTS.find((p) => p.slug === w)).filter((p) => p !== undefined);
  const others = SERVICES.filter((x) => x.slug !== slug);
  const hero = HERO_VISUALS[slug];

  const lists = (
    <>
      <p className="cp-eyebrow">Best for</p>
      <ul className="cp-checks cp-checks-ink" style={{ marginTop: 16 }}>
        {bestFor.map((b) => <li key={b}><Check />{b}</li>)}
      </ul>
      <div className={s.asideBlock}>
        <p className="cp-eyebrow">Tools &amp; stack</p>
        <ul className="cp-chips cp-chips-paper" style={{ marginTop: 12 }}>
          {stack.map((t) => <li key={t} className="cp-chip">{t}</li>)}
        </ul>
      </div>
    </>
  );

  return (
    <SiteShell pageKey={slug}>
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/#services' }, { label: name }]} />

      {/* ── HERO ── */}
      <section aria-labelledby="svc-title" className={s.hero}>
        <div className={`cp-container ${s.heroRow}`}>
          <div className={hero?.wide ? s.heroTextNarrow : undefined}>
            <p className="cp-eyebrow">Service {num} · {name}</p>
            <h1 id="svc-title" className="cp-h1">
              {title.slice(0, -1).map((line) => <span key={line}>{line}<br /></span>)}
              <span className="cp-tail">{title[title.length - 1]}</span>
            </h1>
            <p className="cp-lead" style={{ maxWidth: 560 }}>{intro}</p>
            <div className={s.ctas}>
              <Link href="/contact" className="cp-btn cp-lift cp-arrow">Book a free call <Arrow /></Link>
              {work.length > 0
                ? <a href="#work" className="cp-btn-secondary cp-lift">See the work</a>
                : <Link href="/work" className="cp-btn-secondary cp-lift">See the work</Link>}
            </div>
          </div>
          {hero ? <hero.Visual /> : <aside aria-label="Who it’s for" className={s.aside}>{lists}</aside>}
        </div>
      </section>

      {/* ── OVERVIEW ── */}
      <section aria-labelledby="ov-title" className="cp-section cp-band">
        <div className="cp-container cp-two cp-reveal">
          <div>
            <p className="cp-eyebrow">Overview</p>
            {overview.sidebar && <p className="cp-small" style={{ marginTop: 16, fontSize: 15 }}>{overview.sidebar}</p>}
            {listsInOverview && <div className={s.ovLists}>{lists}</div>}
          </div>
          <div>
            <h2 id="ov-title" className="cp-h2 cp-h2-sm">{overview.heading}</h2>
            {overview.body.map((p, i) => <p key={i} className="cp-text">{p}</p>)}
          </div>
        </div>
      </section>

      {/* ── WHAT'S INCLUDED ── */}
      <section aria-labelledby="inc-title" className="cp-section">
        <div className="cp-container">
          <p className="cp-eyebrow">What’s included</p>
          <h2 id="inc-title" className="cp-h2 cp-measure" style={{ marginBottom: 48 }}>
            Everything you need, <span className="cp-tail">handled by one team.</span>
          </h2>
          <div className="cp-g3">
            {offerings.map((o, i) => (
              <article key={o.title} className={`cp-card cp-reveal ${s.offer}`}>
                <span className="cp-num">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="cp-h3">{o.title}</h3>
                <p className="cp-p">{o.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section aria-labelledby="how-title" className="cp-section cp-band">
        <div className="cp-container">
          <p className="cp-eyebrow">How it works</p>
          <h2 id="how-title" className="cp-h2 cp-measure" style={{ marginBottom: 48 }}>
            A clear process, <span className="cp-tail">from first call to launch.</span>
          </h2>
          <ol className="cp-g4">
            {process.map((st) => (
              <li key={st.title} className="cp-card-paper cp-step cp-reveal">
                <span className="cp-pill">{st.period}</span>
                <h3 className="cp-h3">{st.title}</h3>
                <p className="cp-p">{st.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── RELATED WORK ── */}
      {work.length > 0 && (
        <section id="work" aria-labelledby="rel-title" className="cp-section">
          <div className="cp-container">
            <p className="cp-eyebrow">Related work</p>
            <h2 id="rel-title" className="cp-h2" style={{ marginBottom: 48 }}>{name} we’ve shipped.</h2>
            <div className="cp-bento">
              {work.map((p, i) => {
                // One project takes the row; with three, the third does.
                const full = work.length === 1 || (work.length === 3 && i === 2);
                return full
                  ? <ProjectCard key={p.slug} project={p} className="cp-w-12" aspect="21 / 9" showLists={false}
                      useWide={work.length === 1} sizes="(max-width: 1000px) 100vw, 1160px" />
                  : <ProjectCard key={p.slug} project={p} showLists={false} />;
              })}
            </div>
          </div>
        </section>
      )}

      {/* ── FAQ ── */}
      <section aria-labelledby="faq-title" className="cp-section cp-band">
        <div className={`cp-container ${s.faq}`}>
          <div className="cp-sticky">
            <p className="cp-eyebrow">FAQ</p>
            <h2 id="faq-title" className="cp-h2">Common questions.</h2>
            <p className="cp-text">Still deciding? A free 30-minute call is the fastest way to get a straight answer.</p>
            <div style={{ marginTop: 24 }}>
              <Link href="/contact" className="cp-btn cp-lift cp-arrow">Book a free call <Arrow /></Link>
            </div>
          </div>
          <dl className={s.faqList}>
            {faqs.map((f) => (
              <div key={f.q} className={`cp-reveal ${s.faqItem}`}>
                <dt>{f.q}</dt>
                <dd>{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── OTHER SERVICES ── */}
      <section aria-labelledby="other-title" className="cp-section">
        <div className="cp-container">
          <h2 id="other-title" className="cp-eyebrow">Other services</h2>
          <ul className="cp-g3" style={{ marginTop: 24 }}>
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/services/${o.slug}`} className={`cp-card cp-lift cp-arrow ${s.other}`}>
                  <span className="cp-num">{o.num}</span>
                  <b>{o.name}</b>
                  <span className={s.sub}>{o.sub}</span>
                  <span className={s.more}>Learn more <Arrow /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand lead="Ready to get" tail="started?" text="Book a free 30-minute call and let’s talk about what you’re building." />
    </SiteShell>
  );
}
