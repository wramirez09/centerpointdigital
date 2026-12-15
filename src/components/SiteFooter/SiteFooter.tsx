import Link from 'next/link';
import SERVICES from '@/app/services/services';
import { External, LogoMark } from '@/components/Icons/Icons';
import { SITE } from '@/components/site';

const COMPANY = [
  { label: 'About us', href: '/about' },
  { label: 'Our work', href: '/work' },
  { label: 'For agencies', href: '/for-agencies' },
  { label: 'Contact', href: '/contact' },
];

const LEGAL = [
  { label: 'Privacy policy', href: '/privacy' },
  { label: 'Terms of use', href: '/terms' },
];

const PROFILES = [
  { label: 'LinkedIn', href: SITE.linkedin },
  { label: 'Behance', href: SITE.behance },
];

export default function SiteFooter() {
  return (
    <footer className="cp-footer">
      <div className="cp-container">
        <div className="cp-footer-cols">
          <div className="cp-footer-brand">
            <Link href="/" className="cp-logo" aria-label="CenterPoint Digital home">
              <LogoMark />
              <span className="cp-wordmark" aria-hidden="true">CenterPoint <span>Digital</span></span>
            </Link>
            <p>A digital agency helping small businesses and startups build products they’re proud of. Based in Chicago, working remote-first.</p>
            <a href={SITE.tel} className="cp-footer-phone">{SITE.phone}</a>
            <ul className="cp-footer-social" aria-label="CenterPoint Digital elsewhere">
              {PROFILES.map((p) => (
                <li key={p.label}>
                  <a href={p.href} rel="me noopener"><span className="cp-ul">{p.label}</span><External /></a>
                </li>
              ))}
            </ul>
          </div>
          <nav aria-labelledby="footer-services" className="cp-footer-col">
            <p id="footer-services" className="cp-eyebrow">Services</p>
            <ul>
              {SERVICES.map((s) => (
                <li key={s.slug}><Link href={`/services/${s.slug}`}><span className="cp-ul">{s.name}</span></Link></li>
              ))}
            </ul>
          </nav>
          <nav aria-labelledby="footer-company" className="cp-footer-col">
            <p id="footer-company" className="cp-eyebrow">Company</p>
            <ul>
              {COMPANY.map((c) => (
                <li key={c.href}><Link href={c.href}><span className="cp-ul">{c.label}</span></Link></li>
              ))}
            </ul>
          </nav>
          <nav aria-labelledby="footer-legal" className="cp-footer-col">
            <p id="footer-legal" className="cp-eyebrow">Legal</p>
            <ul>
              {LEGAL.map((l) => (
                <li key={l.href}><Link href={l.href}><span className="cp-ul">{l.label}</span></Link></li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="cp-footer-bottom">
          <span>© {new Date().getFullYear()} CenterPoint Digital. All rights reserved.</span>
          <a href="#top">Back to top</a>
        </div>
      </div>
      <div className="cp-mspace" aria-hidden="true" />
    </footer>
  );
}
