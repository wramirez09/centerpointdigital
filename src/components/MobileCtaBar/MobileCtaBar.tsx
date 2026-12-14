import Link from 'next/link';
import { Phone } from '@/components/Icons/Icons';
import { SITE } from '@/components/site';

/** Call / book bar pinned to the bottom of the screen on phones (≤640px). */
export default function MobileCtaBar({ bookHref }: { bookHref: string }) {
  return (
    <div className="cp-mbar">
      <a href={SITE.tel} className="cp-btn-secondary"><Phone />Call</a>
      {bookHref.startsWith('#')
        ? <a href={bookHref} className="cp-btn">Book a free call</a>
        : <Link href={bookHref} className="cp-btn">Book a free call</Link>}
    </div>
  );
}
