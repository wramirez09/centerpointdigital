import Image from 'next/image';
import Link from 'next/link';
import type { Project } from '@/app/work/projects';
import s from './ParallaxCard.module.css';

// The frame color behind a full-page site shot while it loads.
const PAPER = 'var(--cp-paper)';

/** How a project shows on these cards where it differs from its project entry: the shot, its crop,
    the frame behind it, the meta line. */
const CARD: Record<string, { img?: string; position?: string; bg?: string; meta?: string }> = {
  'spotless-carwash': { position: 'left top', bg: PAPER, meta: 'Next.js, Sanity, Stripe' },
  'sterling-foster':  { bg: PAPER, meta: 'Static site, Cloudflare Pages' },
  'one-stop':         { img: '/images/projects/oneStop/home-redesign.webp', position: 'center center', bg: PAPER, meta: 'Next.js, Tailwind CSS' },
  'runaway-cow':      { meta: 'Spec redesign pitch' },
};

/**
 * A project card where the screenshot fills the card and a white panel with the year, stack and
 * name floats over it; on scroll the two drift against each other (cp-par-card-* in styles/cp.css).
 * The whole card is the link, named by its title. `wide` uses the project's wide shot, if it has one.
 */
export default function ParallaxCard({ p, span, sizes, wide = false, idPrefix = 'card' }: {
  p: Project; span: string; sizes: string; wide?: boolean; idPrefix?: string;
}) {
  const card = CARD[p.slug] ?? {};
  const src = card.img ?? ((wide && p.wideImgSrc) || p.imgSrc!);
  const id = `${idPrefix}-${p.slug}`;
  return (
    <Link href={`/work/${p.slug}`} className={`${span} ${s.card} cp-lift cp-zoom cp-reveal`}
      aria-labelledby={`${id}-title`} aria-describedby={`${id}-meta`}>
      <div className={s.media} style={{ background: card.bg ?? p.imgBg }}>
        <Image src={src} alt={p.imgLabel} fill className="cp-par-card-img" sizes={sizes}
          style={{ objectFit: 'cover', objectPosition: card.position ?? 'center top' }} />
      </div>
      <div className={`${s.panel} cp-par-card-body`}>
        <p id={`${id}-meta`} className="cp-meta">{p.year} · {card.meta ?? p.tag}</p>
        <h3 id={`${id}-title`} className="cp-h3" style={{ marginTop: 2 }}>{p.name}</h3>
      </div>
    </Link>
  );
}
