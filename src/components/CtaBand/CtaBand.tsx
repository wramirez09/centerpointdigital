import Link from 'next/link';
import { Arrow } from '@/components/Icons/Icons';
import { SITE } from '@/components/site';

/** Closing "book a call" band. The headline is `lead` in white and `tail` in gray. */
export default function CtaBand({ lead, tail, text, label = 'Book a free call', href = '/contact' }: {
  lead: string;
  tail: string;
  text: string;
  label?: string;
  href?: string;
}) {
  return (
    <section aria-labelledby="cta-title" className="cp-section cp-dark">
      <div className="cp-container cp-cta cp-reveal">
        <div>
          <h2 id="cta-title" className="cp-h2 cp-h2-cta">{lead} <span className="cp-tail">{tail}</span></h2>
          <p className="cp-text" style={{ maxWidth: 520 }}>{text}</p>
        </div>
        <div className="cp-cta-actions">
          <Link href={href} className="cp-btn-inverse cp-lift cp-arrow">{label} <Arrow /></Link>
          <a href={SITE.tel} className="cp-underline">or call {SITE.phone}</a>
        </div>
      </div>
    </section>
  );
}
