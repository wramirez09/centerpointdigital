import Link from 'next/link';
import SiteShell from '@/components/SiteShell/SiteShell';
import Breadcrumbs from '@/components/Breadcrumbs/Breadcrumbs';
import { pageMeta } from '@/components/seo';
import { SITE } from '@/components/site';

export const metadata = pageMeta({
  title: 'Privacy Policy | CenterPoint Digital',
  description: 'What CenterPoint Digital collects through this website, why, who helps us process it, and how to ask us to see or delete your information.',
  path: '/privacy',
});

export default function PrivacyPage() {
  return (
    <SiteShell>
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Privacy policy' }]} />
      <section aria-labelledby="legal-title" className="cp-legal">
        <div className="cp-container">
          <p className="cp-eyebrow">Legal</p>
          <h1 id="legal-title" className="cp-h1">Privacy policy</h1>
          <p className="cp-meta" style={{ marginTop: 16 }}>Last updated December 14, 2026</p>

          <div className="cp-prose">
            <p>
              This policy explains what CenterPoint Digital (“we”, “us”), a digital agency based in Chicago, Illinois,
              collects when you use centerpointdigital.cc, how we use it, and the choices you have.
            </p>

            <h2>What we collect</h2>
            <ul>
              <li>
                <strong>What you send us.</strong> When you use a contact form, we receive your name, email address, the
                service and timeline you pick, and your message. On the contact page you can also add your company and
                phone number.
              </li>
              <li>
                <strong>How you use the site.</strong> We use Google Analytics to understand which pages people visit.
                It uses cookies to collect information such as the pages you view, how you arrived, your browser and
                device, and your approximate location.
              </li>
              <li>
                <strong>Technical data.</strong> Our hosting provider, Cloudflare, processes information such as your IP
                address to deliver the site and protect it from abuse.
              </li>
            </ul>

            <h2>How we use it</h2>
            <p>
              We use what you send us to reply to you, schedule calls, prepare proposals and carry out work you hire us
              for. We use analytics to see how the site is used and improve it. We don’t sell your personal information.
            </p>

            <h2>Who helps us</h2>
            <p>We rely on a few service providers, who handle information on our behalf:</p>
            <ul>
              <li><strong>EmailJS</strong> delivers contact form messages to our inbox.</li>
              <li><strong>Google Analytics</strong> measures site traffic.</li>
              <li><strong>Cloudflare</strong> hosts the site.</li>
            </ul>
            <p>We may also share information if the law requires it.</p>

            <h2>Cookies and your choices</h2>
            <p>
              Google Analytics sets cookies in your browser. You can block or delete cookies in your browser settings,
              or install Google’s <a href="https://tools.google.com/dlpage/gaoptout">Analytics opt-out add-on</a>. The
              site works without them.
            </p>

            <h2>How long we keep it</h2>
            <p>
              We keep messages and project correspondence for as long as we need them to work with you and to keep
              business records, then delete them.
            </p>

            <h2>Your rights</h2>
            <p>
              You can ask us what personal information we have about you, ask us to correct it, or ask us to delete it.
              Call us at <a href={SITE.tel}>{SITE.phone}</a> or send a message through our{' '}
              <Link href="/contact">contact page</Link>, and we’ll respond within a reasonable time.
            </p>

            <h2>Children</h2>
            <p>This site isn’t meant for children under 13, and we don’t knowingly collect their information.</p>

            <h2>Changes</h2>
            <p>If we change this policy, we’ll update it here and change the date at the top.</p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
