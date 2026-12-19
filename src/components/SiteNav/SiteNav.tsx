'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import MobileMenu from '@/components/MobileMenu/MobileMenu';
import { ChevronDown, LogoMark, Phone } from '@/components/Icons/Icons';
import { SITE } from '@/components/site';
import SERVICES from '@/app/services/services';

// Services lives on the home page, so it stays a plain <a>: on the home page a click just scrolls.
// It also opens a dropdown of the service pages (menu: true).
export const NAV_LINKS = [
  { label: 'Services', href: '/#services', section: '/services', menu: true },
  { label: 'Work', href: '/work', section: '/work' },
  { label: 'About', href: '/about', section: '/about' },
  { label: 'For agencies', href: '/for-agencies', section: '/for-agencies' },
];

/** aria-current for a nav link: "page" on that exact page, "true" anywhere inside its section. */
export function currentFor(pathname: string, href: string, section: string) {
  if (pathname === href) return 'page' as const;
  if (pathname === section || pathname.startsWith(`${section}/`)) return 'true' as const;
  return undefined;
}

/** Sticky top bar. The links collapse into MobileMenu at ≤900px. */
export default function SiteNav({ bookHref }: { bookHref: string }) {
  const pathname = usePathname() ?? '/';

  return (
    <header className="cp-header">
      <div className="cp-header-inner">
        <Link href="/" className="cp-logo" aria-label="CenterPoint Digital home">
          <LogoMark />
          <span className="cp-wordmark" aria-hidden="true">CenterPoint <span>Digital</span></span>
        </Link>
        <nav aria-label="Main" className="cp-navlinks">
          {NAV_LINKS.map(({ label, href, section, menu }) => {
            const current = currentFor(pathname, href, section);
            const inner = <span className={`cp-ul${current ? ' cp-ul-on' : ''}`}>{label}</span>;
            // The list opens on hover and on keyboard focus (CSS :focus-within), so Tab from the
            // trigger walks straight into the service links.
            if (menu) return (
              <div key={href} className="cp-dd">
                <a href={href} aria-current={current} className="cp-dd-trigger">{inner}<ChevronDown /></a>
                <div className="cp-dd-menu">
                  <ul aria-label={label}>
                    {SERVICES.map((s) => {
                      const to = `/services/${s.slug}`;
                      return <li key={s.slug}><Link href={to} aria-current={pathname === to ? 'page' : undefined}>{s.name}</Link></li>;
                    })}
                  </ul>
                </div>
              </div>
            );
            return href.includes('#')
              ? <a key={href} href={href} aria-current={current}>{inner}</a>
              : <Link key={href} href={href} aria-current={current}>{inner}</Link>;
          })}
        </nav>
        <a href={SITE.tel} className="cp-navphone"><Phone />{SITE.phone}</a>
        {bookHref.startsWith('#')
          ? <a href={bookHref} className="cp-btn cp-btn-sm cp-navcta cp-lift">Book a free call</a>
          : <Link href={bookHref} className="cp-btn cp-btn-sm cp-navcta cp-lift">Book a free call</Link>}
        <MobileMenu bookHref={bookHref} />
      </div>
    </header>
  );
}
