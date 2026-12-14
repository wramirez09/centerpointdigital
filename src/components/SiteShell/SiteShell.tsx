import type { ReactNode } from 'react';
import { DM_Sans } from 'next/font/google';
import SiteNav from '@/components/SiteNav/SiteNav';
import SiteFooter from '@/components/SiteFooter/SiteFooter';
import MobileCtaBar from '@/components/MobileCtaBar/MobileCtaBar';
import '@/styles/cp.css';

const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans', display: 'swap' });

/**
 * Page frame for every CenterPoint page: header, <main>, footer and the mobile call bar.
 * `pageKey` remounts <main> when only a route param changes (one case study to the next),
 * so the entry transition plays on every navigation. `bookHref` is where "Book a free call"
 * goes: the in-page form on pages that have one, /contact everywhere else.
 */
export default function SiteShell({ children, pageKey, bookHref = '/contact' }: {
  children: ReactNode;
  pageKey?: string;
  bookHref?: string;
}) {
  return (
    <div id="top" className={`cp-root ${dmSans.variable}`}>
      <a href="#main" className="cp-skip">Skip to content</a>
      <SiteNav bookHref={bookHref} />
      <main id="main" key={pageKey} className="cp-page">
        {children}
      </main>
      <SiteFooter />
      <MobileCtaBar bookHref={bookHref} />
    </div>
  );
}
