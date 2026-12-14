import Link from 'next/link';
import SiteShell from '@/components/SiteShell/SiteShell';
import Breadcrumbs from '@/components/Breadcrumbs/Breadcrumbs';
import { pageMeta } from '@/components/seo';
import { SITE } from '@/components/site';

export const metadata = pageMeta({
  title: 'Terms of Use | CenterPoint Digital',
  description: 'The terms for using the CenterPoint Digital website, including how project work is agreed and who owns the content shown here.',
  path: '/terms',
});

export default function TermsPage() {
  return (
    <SiteShell>
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Terms of use' }]} />
      <section aria-labelledby="legal-title" className="cp-legal">
        <div className="cp-container">
          <p className="cp-eyebrow">Legal</p>
          <h1 id="legal-title" className="cp-h1">Terms of use</h1>
          <p className="cp-meta" style={{ marginTop: 16 }}>Last updated December 14, 2026</p>

          <div className="cp-prose">
            <p>
              These terms cover your use of centerpointdigital.cc, the website of CenterPoint Digital (“we”, “us”).
              By using the site, you agree to them.
            </p>

            <h2>Information on this site</h2>
            <p>
              The site describes our services and past work for general information. We keep it accurate, but we don’t
              guarantee that everything is complete or current. Results from past projects show what we’ve achieved
              before, not what any future project will achieve.
            </p>

            <h2>Projects and quotes</h2>
            <p>
              Sending a form or booking a call doesn’t create a client relationship or an obligation for either of us.
              Project work is governed by a separate written agreement that sets out the scope, price and terms.
            </p>

            <h2>Content and ownership</h2>
            <p>
              The site’s text, design and code belong to CenterPoint Digital unless noted otherwise. Client and agency
              names, logos and screenshots belong to their owners and appear here to describe work we did. Please don’t
              copy or reuse material from the site without permission.
            </p>

            <h2>Links to other sites</h2>
            <p>
              Some pages link to other websites, such as projects we built. We don’t control those sites and aren’t
              responsible for their content or how they handle your information.
            </p>

            <h2>No warranty</h2>
            <p>
              The site is provided “as is”. To the extent the law allows, we aren’t liable for losses that come from
              using it or relying on its content.
            </p>

            <h2>Privacy</h2>
            <p>
              Our <Link href="/privacy">privacy policy</Link> explains what we collect through the site and how we use it.
            </p>

            <h2>Changes and questions</h2>
            <p>
              We may update these terms from time to time; the date at the top shows the latest version. Questions? Call{' '}
              <a href={SITE.tel}>{SITE.phone}</a> or use our <Link href="/contact">contact page</Link>.
            </p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
