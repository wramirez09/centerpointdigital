import Link from 'next/link';
import SiteShell from '@/components/SiteShell/SiteShell';
import RecoverPath from '@/components/RecoverPath/RecoverPath';
import PROJECTS from './work/projects';
import SERVICES from './services/services';

export const metadata = {
  title: 'Page not found | CenterPoint Digital',
  robots: { index: false },
};

const PATHS = [
  '/',
  '/work',
  ...PROJECTS.map((p) => `/work/${p.slug}`),
  ...SERVICES.map((s) => `/services/${s.slug}`),
  '/about',
  '/for-agencies',
  '/contact',
  '/privacy',
  '/terms',
];

export default function NotFound() {
  return (
    <SiteShell>
      <RecoverPath paths={PATHS} />
      <section style={{ maxWidth: 640, margin: '0 auto', padding: '120px 24px', textAlign: 'center' }}>
        <h1 style={{ fontSize: 40, margin: '0 0 16px' }}>Page not found</h1>
        <p style={{ margin: '0 0 32px', opacity: 0.75 }}>
          The page you were looking for has moved or never existed.
        </p>
        <p>
          <Link href="/">Home</Link> · <Link href="/work">Our work</Link> · <Link href="/contact">Contact</Link>
        </p>
      </section>
    </SiteShell>
  );
}
