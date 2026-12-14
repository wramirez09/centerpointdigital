'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import PROJECTS from '@/app/work/projects';
import SERVICES from '@/app/services/services';
import { SITE } from '@/components/site';
import styles from './MobileMenu.module.css';

const PAGES = [
  { label: 'Home', href: '/' },
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'For agencies', href: '/for-agencies' },
  { label: 'Contact', href: '/contact' },
];

/**
 * Menu button + slide-out panel for ≤900px, where the header hides its links.
 * The panel is portalled out of the header (its backdrop-filter would otherwise become the
 * containing block of this fixed panel) into the page root, so it keeps the site font.
 */
export default function MobileMenu({ bookHref }: { bookHref: string }) {
  const [open, setOpen] = useState(false);
  const [host, setHost] = useState<HTMLElement | null>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname() ?? '/';

  useEffect(() => setHost(document.getElementById('top') ?? document.body), []);
  // Close when the route changes (e.g. after tapping a project).
  useEffect(() => setOpen(false), [pathname]);

  const close = useCallback(() => {
    setOpen(false);
    toggleRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    panel?.querySelector<HTMLElement>('button')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { close(); return; }
      if (e.key !== 'Tab' || !panel) return;
      // Keep focus inside the open dialog.
      const items = panel.querySelectorAll<HTMLElement>('a[href], button');
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, close]);

  const current = (href: string) => (pathname === href ? ('page' as const) : undefined);
  const dismiss = () => setOpen(false);

  const panel = (
    <div className={`${styles.layer} ${open ? styles.open : ''}`} inert={!open}>
      <div className={styles.backdrop} onClick={close} />
      <div ref={panelRef} id="cp-mobile-menu" className={styles.panel} role="dialog" aria-modal="true" aria-label="Menu">
        <div className={styles.head}>
          <span className={styles.title}>Menu</span>
          <button type="button" className={styles.close} onClick={close} aria-label="Close menu">
            <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
              <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <nav className={styles.body} aria-label="Site">
          <ul className={styles.pages}>
            {PAGES.map((p) => (
              <li key={p.href}>
                <Link href={p.href} onClick={dismiss} className={styles.pageLink} aria-current={current(p.href)}>
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>

          <p className={styles.group}>Services</p>
          <ul className={styles.list}>
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} onClick={dismiss} className={styles.subLink}
                  aria-current={current(`/services/${s.slug}`)}>
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>

          <p className={styles.group}>Work</p>
          <ul className={styles.list}>
            {PROJECTS.map((p) => (
              <li key={p.slug}>
                <Link href={`/work/${p.slug}`} onClick={dismiss} className={styles.subLink}
                  aria-current={current(`/work/${p.slug}`)}>
                  <span>{p.name}</span>
                  <span className={styles.subTag}>{p.tag}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.foot}>
          {bookHref.startsWith('#')
            ? <a href={bookHref} onClick={dismiss} className={styles.cta}>Book a free call</a>
            : <Link href={bookHref} onClick={dismiss} className={styles.cta}>Book a free call</Link>}
          <a href={SITE.tel} className={styles.call}>Call {SITE.phone}</a>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <button ref={toggleRef} type="button" className={styles.toggle} onClick={() => setOpen(true)}
        aria-label="Open menu" aria-expanded={open} aria-controls="cp-mobile-menu">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
          strokeLinecap="round" aria-hidden="true">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </button>
      {host && createPortal(panel, host)}
    </>
  );
}
