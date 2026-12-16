import Image from 'next/image';
import Link from 'next/link';
import SiteShell from '@/components/SiteShell/SiteShell';
import ProjectCard from '@/components/ProjectCard/ProjectCard';
import CtaBand from '@/components/CtaBand/CtaBand';
import StatNum, { cap } from '@/components/StatNum/StatNum';
import { Arrow } from '@/components/Icons/Icons';
import { pageMeta } from '@/components/seo';
import AgencyWork from './AgencyWork';
import { FEATURED_PROJECT as featured, GRID_PROJECTS } from './projects';
import s from './work.module.css';

export const metadata = pageMeta({
  title: 'Our Work | CenterPoint Digital',
  description: 'Selected projects from CenterPoint Digital: a production AI prior-authorization engine, small-business websites, a mobile app and an Alexa skill, plus earlier agency work.',
  path: '/work',
});

export default function WorkPage() {
  // Cards on this page use full-screen grabs sized to the card where a project has one.
  const live = GRID_PROJECTS.filter((p) => !p.comingSoon).map((p) => ({ ...p, imgSrc: p.workImgSrc ?? p.imgSrc }));
  const soon = GRID_PROJECTS.filter((p) => p.comingSoon);
  const results = featured.featuredResults ?? featured.results?.slice(0, 3) ?? [];
  const link = featured.featuredLink;   // e.g. the live app, in place of the case study
  const titleLines = (featured.featuredTitle ?? featured.name).split('\n').map((line, i) => (
    <span key={line}>{i > 0 && <br />}{line}</span>
  ));
  const meta = ([['Client', featured.client], ['Year', featured.year], ['Timeline', featured.timeline]] as const)
    .filter(([, v]) => v);

  return (
    <SiteShell>
      <section aria-labelledby="work-title" className={s.hero}>
        <div className={`cp-container ${s.heroRow}`}>
          <div>
            <p className="cp-eyebrow">Selected projects</p>
            <h1 id="work-title" className="cp-h1">Work we’re <span className="cp-tail">proud of.</span></h1>
          </div>
          <p className="cp-lead">
            Every project starts with a real problem and ends with measurable results. Here’s a selection of what we’ve shipped.
          </p>
        </div>
      </section>

      <section aria-labelledby="featured-title" className={s.featured}>
        <div className="cp-container">
          <h2 id="featured-title" className="cp-eyebrow">Featured project</h2>
          <article className={`cp-feature cp-card-link cp-zoom cp-arrow cp-reveal ${s.featuredCard}`}>
            <div className={`cp-feature-media cp-par ${s.media}`} style={{ background: featured.imgBg }}>
              <Image src={(featured.workImgSrc ?? featured.imgSrc)!} alt={`${featured.hoverName}: ${featured.imgLabel.toLowerCase()}`} fill priority
                sizes="(max-width: 1000px) 100vw, 640px" style={{ objectFit: 'cover', objectPosition: 'center top' }} />
            </div>
            <div className="cp-feature-body">
              <span className="cp-tag">{featured.tag}</span>
              <h3 className="cp-h3-card" style={{ marginTop: 20 }}>
                {link
                  ? <a href={link.href} target="_blank" rel="noopener" className="cp-stretch">
                      {titleLines}<span className="cp-sr"> (opens in a new tab)</span>
                    </a>
                  : <Link href={`/work/${featured.slug}`} className="cp-stretch">{titleLines}</Link>}
              </h3>
              <p className="cp-p" style={{ marginTop: 16 }}>{featured.featuredDesc ?? featured.desc}</p>
              <dl className={s.meta}>
                {meta.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
              </dl>
              <div className={s.results}>
                {results.map((r) => (
                  <div key={r.lbl}><b><StatNum num={r.num} /></b><span>{cap(r.lbl)}</span></div>
                ))}
              </div>
              <span className={s.cardLink} aria-hidden="true">{link?.label ?? 'Read the case study'} <Arrow /></span>
            </div>
          </article>
        </div>
      </section>

      <section aria-labelledby="all-title" className="cp-section cp-band">
        <div className="cp-container">
          <div className="cp-head-row">
            <div>
              <p className="cp-eyebrow">{GRID_PROJECTS.length + 1} projects</p>
              <h2 id="all-title" className="cp-h2">All projects</h2>
            </div>
            <p className="cp-text" style={{ margin: 0, maxWidth: 420 }}>
              Client sites, product builds, a spec pitch and two launches in progress.
            </p>
          </div>
          <div className="cp-bento">
            {live.map((p, i) => {
              // An odd one out at the end takes the full row.
              const alone = i === live.length - 1 && live.length % 2 === 1;
              return alone
                ? <ProjectCard key={p.slug} project={p} className="cp-w-12" aspect="21 / 9" sizes="(max-width: 1000px) 100vw, 1160px" />
                : <ProjectCard key={p.slug} project={p} />;
            })}
          </div>
          {soon.length > 0 && (
            <>
              <div className={s.divider}><h3 className="cp-eyebrow">In progress</h3></div>
              <div className="cp-bento">
                {soon.map((p) => <ProjectCard key={p.slug} project={p} />)}
              </div>
            </>
          )}
        </div>
      </section>

      <section id="archive" aria-labelledby="agency-title" className="cp-section cp-dark">
        <div className="cp-container">
          <div className="cp-head-row">
            <div>
              <p className="cp-eyebrow">Before CenterPoint</p>
              <h2 id="agency-title" className="cp-h2">Previous agency work</h2>
            </div>
            <p className="cp-text" style={{ margin: 0, maxWidth: 440 }}>
              Microsites, prototypes and campaign builds for agencies and their clients, as published on Behance.
            </p>
          </div>
          <AgencyWork />
        </div>
      </section>

      <CtaBand lead="Ready to be our" tail="next project?"
        text="Book a free 30-minute discovery call and let’s talk about what you’re building. No commitment, just a conversation." />
    </SiteShell>
  );
}
