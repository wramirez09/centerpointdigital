import Link from 'next/link';
import SiteShell from '@/components/SiteShell/SiteShell';
import Breadcrumbs from '@/components/Breadcrumbs/Breadcrumbs';
import AgencyLogos from '@/components/AgencyLogos/AgencyLogos';
import ContactForm from '@/components/ContactForm/ContactForm';
import { Arrow } from '@/components/Icons/Icons';
import { pageMeta } from '@/components/seo';
import { SITE } from '@/components/site';
import s from './contact.module.css';

export const metadata = pageMeta({
  title: 'Contact | Book a Free 30-Minute Call | CenterPoint Digital',
  description: 'Tell us what you’re building. Book a free 30-minute discovery call with CenterPoint Digital, or call (773) 780-0098. We reply within one business day.',
  path: '/contact',
});

const NEXT_STEPS = [
  { title: 'Reply within one business day', body: 'We read every message and answer with times that work for a call.' },
  { title: 'A 30-minute discovery call', body: 'Your business, your customers, and what a win looks like.' },
  { title: 'Scope and price before any work starts', body: 'No unnecessary scope, no hidden fees, no surprises.' },
];

export default function ContactPage() {
  return (
    <SiteShell bookHref="#contact-form">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Contact' }]} />

      <section aria-labelledby="ct-title" className={s.main}>
        <div className={`cp-container ${s.row}`}>
          <div className={s.intro}>
            <p className="cp-eyebrow">Let’s talk</p>
            <h1 id="ct-title" className="cp-h1">Tell us what you’re <span className="cp-tail">building.</span></h1>
            <p className="cp-lead" style={{ maxWidth: 480 }}>
              Book a free 30-minute discovery call. We’ll learn about your business and show you exactly how we can
              help — no commitment, no pressure.
            </p>
            <h2 className="cp-eyebrow" style={{ marginTop: 40 }}>What happens next</h2>
            <ol className={s.next}>
              {NEXT_STEPS.map((step, i) => (
                <li key={step.title}>
                  <span className={s.n} aria-hidden="true">{i + 1}</span>
                  <div><b>{step.title}</b><p>{step.body}</p></div>
                </li>
              ))}
            </ol>
            <div className={s.alts}>
              <div>
                <p className="cp-small">Prefer to talk now?</p>
                <a href={SITE.tel} className={s.phone}>{SITE.phone}</a>
              </div>
              <div>
                <p className="cp-small">Running an agency?</p>
                <Link href="/for-agencies" className="cp-link cp-arrow" style={{ fontSize: 16 }}>White-label partnerships <Arrow /></Link>
              </div>
            </div>
          </div>
          <div id="contact-form" className={`cp-card cp-raised ${s.formCard}`} style={{ borderRadius: 22 }}>
            <ContactForm idPrefix="ct" extended />
          </div>
        </div>
      </section>

      <section aria-labelledby="logos-title" className={`cp-band ${s.logos}`}>
        <div className="cp-container">
          <h2 id="logos-title" className="cp-eyebrow">Agencies we’ve worked with</h2>
          <AgencyLogos />
        </div>
      </section>
    </SiteShell>
  );
}
