import Link from 'next/link';
import SiteShell from '@/components/SiteShell/SiteShell';
import Breadcrumbs from '@/components/Breadcrumbs/Breadcrumbs';
import CtaBand from '@/components/CtaBand/CtaBand';
import AgencyLogos from '@/components/AgencyLogos/AgencyLogos';
import { Arrow, Check } from '@/components/Icons/Icons';
import { pageMeta } from '@/components/seo';
import s from './forAgencies.module.css';

export const metadata = pageMeta({
  title: 'White-Label Development for Agencies | CenterPoint Digital',
  description: 'White-label AI features, front-end overflow, and project rescue for agencies. Fixed fees, NDA-first, built in React and TypeScript.',
  path: '/for-agencies',
});

const OFFERS = [
  {
    title: 'White-label AI features',
    body: 'Copilots, AI search, and interactive apps inside ChatGPT, Claude, and Microsoft 365 Copilot, delivered inside your client’s product under your brand.',
    detail: 'Fixed price per package, so you can mark it up with confidence.',
  },
  {
    title: 'Front-end overflow',
    body: 'React and TypeScript developers when your team is at capacity, by project or by monthly block.',
    detail: 'Senior-level work at wholesale rates.',
  },
  {
    title: 'Project rescue',
    body: 'Slow, broken, or stalled front end? We start with a paid one-day assessment, then fix it on a fixed fee.',
    detail: 'Built for deadlines that can’t move.',
  },
];

const TERMS = [
  'NDA and mutual non-solicit before we see anything. We never contact your clients.',
  'Your client owns what we deliver.',
  'Fixed fees wherever possible; 30–50% deposit to start.',
  'Anonymized case studies only, with your approval.',
];

export default function ForAgenciesPage() {
  return (
    <SiteShell>
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'For agencies' }]} />

      <section aria-labelledby="ag-title" className={s.hero}>
        <div className="cp-container">
          <p className="cp-eyebrow">For agencies · White-label development</p>
          <h1 id="ag-title" className="cp-h1" style={{ maxWidth: 980 }}>
            Your clients want AI. <span className="cp-tail">We build it under your name.</span>
          </h1>
          <div className={s.heroRow}>
            <p className="cp-lead">
              CenterPoint is the white-label development partner for agencies: AI features, extra front-end capacity,
              and rescue for projects in trouble. Your brand, your client, our engineering.
            </p>
            <Link href="/contact" className="cp-btn cp-lift cp-arrow">Book a 20-minute partner call <Arrow /></Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="logos-title" className={`cp-band ${s.logos}`}>
        <div className="cp-container">
          <h2 id="logos-title" className="cp-eyebrow">Agencies we’ve worked with</h2>
          <AgencyLogos />
        </div>
      </section>

      <section aria-labelledby="ways-title" className="cp-section">
        <div className="cp-container">
          <p className="cp-eyebrow">Services</p>
          <h2 id="ways-title" className="cp-h2 cp-measure" style={{ marginBottom: 48 }}>
            Three ways we work <span className="cp-tail">with agencies.</span>
          </h2>
          <div className="cp-g3">
            {OFFERS.map((o, i) => (
              <article key={o.title} className={`cp-card cp-reveal ${s.offer}`}>
                <span className="cp-num">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="cp-h3-lg">{o.title}</h3>
                <p className="cp-p" style={{ marginTop: 10 }}>{o.body}</p>
                <p className={s.detail}>{o.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="terms-title" className="cp-section cp-band">
        <div className={`cp-container cp-reveal ${s.terms}`}>
          <div>
            <p className="cp-eyebrow">Terms</p>
            <h2 id="terms-title" className="cp-h2">How partnering works</h2>
          </div>
          <ul className="cp-checks cp-checks-ink cp-checks-lg">
            {TERMS.map((t) => <li key={t}><Check />{t}</li>)}
          </ul>
        </div>
      </section>

      <CtaBand lead="Have a project that" tail="needs hands now?" label="Book a partner call"
        text="Tell us what’s on your plate. We’ll reply within one business day with a scope and a fixed price." />
    </SiteShell>
  );
}
