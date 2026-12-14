import SiteShell from '@/components/SiteShell/SiteShell';
import Breadcrumbs from '@/components/Breadcrumbs/Breadcrumbs';
import CtaBand from '@/components/CtaBand/CtaBand';
import AgencyLogos from '@/components/AgencyLogos/AgencyLogos';
import { pageMeta } from '@/components/seo';
import SERVICES from '../services/services';
import s from './about.module.css';

export const metadata = pageMeta({
  title: 'About | CenterPoint Digital',
  description: 'A small digital agency for startups and small businesses. Founded 2018, based in Chicago, remote-first.',
  path: '/about',
});

const VALUES = [
  { title: 'Clarity over complexity', body: 'We keep projects lean and purposeful. No unnecessary scope, no hidden fees, no surprises. If something doesn’t make the product better, we don’t build it.' },
  { title: 'Speed to value', body: 'We move fast without cutting corners. Most projects ship in weeks, not months. We believe the best way to validate an idea is to get it in front of real users — fast.' },
  { title: 'Long-term partnership', body: 'We grow with our clients. The relationship doesn’t end at launch — it starts there. We stay close, iterate, and invest in the long-term success of what we ship.' },
];

const STEPS = [
  { title: 'Discovery', when: 'Week 1', body: 'We start with a deep-dive into your business, your users, and your goals. Analytics, interviews, competitor audits — we leave nothing to assumption before a single pixel is designed.' },
  { title: 'Design', when: 'Week 1–2', body: 'Wireframes, visual design, and an interactive prototype. One structured round of feedback, then sign-off. We move fast here because we did the hard thinking upfront.' },
  { title: 'Build', when: 'Week 2–5', body: 'Clean, performant code on modern frameworks. CMS integration, SEO implementation, accessibility compliance. You review on staging before anything goes live.' },
  { title: 'Launch & grow', when: 'Week 5–6+', body: 'QA, launch, and monitoring. We don’t disappear at go-live — we stay close, track what matters, and iterate. Most of our clients stay with us long after the first project ships.' },
];

export default function AboutPage() {
  const stats = [
    { num: '4', unit: 'wk', label: 'Average time from brief to launch' },
    { num: '5.0', label: 'Average client rating' },
    { num: '2018', label: 'Year founded' },
    { num: String(SERVICES.length), label: 'Services under one roof' },
  ];

  return (
    <SiteShell>
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'About' }]} />

      <section aria-labelledby="ab-title" className={s.hero}>
        <div className={`cp-container ${s.heroRow}`}>
          <div>
            <p className="cp-eyebrow">Who we are</p>
            <h1 id="ab-title" className="cp-h1">We build things<br />people are <span className="cp-tail">proud of.</span></h1>
          </div>
          <div>
            <p className="cp-lead" style={{ marginTop: 0 }}>
              CenterPoint is a digital agency for small businesses and startups. We partner closely with founders to ship
              websites, apps, and brands that drive real growth — built fast, built right.
            </p>
            <p className={s.facts}>
              <span className={s.dot} aria-hidden="true" />
              <span>Founded <strong>2018</strong></span>
              <span aria-hidden="true">·</span>
              <span>Based in <strong>Chicago</strong></span>
              <span aria-hidden="true">·</span>
              <span>Remote-first</span>
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="story-title" className="cp-section cp-band">
        <div className={`cp-container ${s.story}`}>
          <div className="cp-sticky">
            <p className="cp-eyebrow">Our story</p>
            <h2 id="story-title" className="cp-h2">Started by founders, <span className="cp-tail">for founders.</span></h2>
          </div>
          <div className={`cp-reveal ${s.storyText}`}>
            <p>CenterPoint started in 2018 when our founders got tired of watching great products fail because of bad digital execution. Too many startups were being sold overpriced, underdelivered agency work — or settling for templates that made them look like everyone else.</p>
            <p>We set out to do the opposite: a small, focused team that works directly with founders, moves fast, and takes quality personally. No account managers, no hand-offs, no wasted weeks. Just sharp people doing the work.</p>
            <p>That’s still what we are today.</p>
            <p>More recently, that same approach has shaped how we build AI — designing and shipping production RAG applications and LLM-powered features for clients who want real results, not demos.</p>
            <p className={s.pull}>We believe great digital products shouldn’t be out of reach for small businesses.</p>
            <p>That belief shapes everything about how we work — from pricing that doesn’t punish early-stage companies, to processes designed to ship in weeks instead of quarters, to relationships that don’t end at launch.</p>
            <p>We’ve worked with solo founders on their first product and with established brands reinventing their digital presence. What every client has in common is that they care deeply about what they’re building — and so do we.</p>
          </div>
        </div>
      </section>

      <section aria-label="CenterPoint in numbers" className={s.numbers}>
        <div className="cp-container cp-stats">
          {stats.map((x) => (
            <div key={x.label} className="cp-reveal">
              <p className="cp-stat">{x.num}{x.unit && <span className="cp-unit">{x.unit}</span>}</p>
              <p className="cp-stat-label">{x.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="values-title" className="cp-section cp-dark">
        <div className="cp-container">
          <p className="cp-eyebrow">What we stand for</p>
          <h2 id="values-title" className="cp-h2 cp-measure" style={{ marginBottom: 48 }}>
            Three things we never <span className="cp-tail">compromise on.</span>
          </h2>
          <div className="cp-g3">
            {VALUES.map((v, i) => (
              <article key={v.title} className={`cp-panel cp-reveal ${s.value}`}>
                <span className="cp-num">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="cp-h3-lg">{v.title}</h3>
                <p className="cp-p">{v.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="clients-title" className={`cp-band ${s.logos}`}>
        <div className="cp-container">
          <h2 id="clients-title" className="cp-eyebrow">Who we’ve worked with</h2>
          <AgencyLogos />
        </div>
      </section>

      <section aria-labelledby="steps-title" className="cp-section">
        <div className="cp-container">
          <p className="cp-eyebrow">How we work</p>
          <h2 id="steps-title" className="cp-h2" style={{ marginBottom: 48 }}>Every project. <span className="cp-tail">Same four steps.</span></h2>
          <ol className="cp-g4">
            {STEPS.map((st, i) => (
              <li key={st.title} className={`cp-card cp-step cp-reveal ${s.step}`}>
                <div className={s.stepHead}>
                  <span className="cp-num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="cp-pill cp-pill-paper">{st.when}</span>
                </div>
                <h3 className="cp-h3">{st.title}</h3>
                <p className="cp-p">{st.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand lead="Let’s build something" tail="together."
        text="Book a free 30-minute discovery call. No commitment — just an honest conversation about what you’re building and how we can help." />
    </SiteShell>
  );
}
