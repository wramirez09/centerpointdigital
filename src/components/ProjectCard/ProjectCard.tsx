import Image from 'next/image';
import Link from 'next/link';
import type { Project } from '@/app/work/projects';
import { Arrow, External } from '@/components/Icons/Icons';

/**
 * Card for one project. The heading's link is stretched over the whole card, so the card is
 * clickable but its accessible name is just the project name. A live site, if there is one, gets
 * its own link, which sits above the stretched one.
 */
export default function ProjectCard({
  project: p, className = 'cp-w-6', aspect = '16 / 10', showLists = true, useWide = false,
  sizes = '(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 580px',
}: {
  project: Project;
  className?: string;
  aspect?: string;
  showLists?: boolean;
  useWide?: boolean;
  sizes?: string;
}) {
  const wide = useWide && p.wideImgSrc;
  const src = wide || p.imgSrc;
  const spec = p.status?.startsWith('Unsolicited');
  const lists = ([['What we did', p.scope], ['Built with', p.stack]] as const).filter(([, items]) => items?.length);

  return (
    <article className={`${className} cp-pcard cp-lift cp-zoom cp-arrow cp-reveal`}>
      {/* Wide banners are 2600×680; show them whole. */}
      <div className={`cp-pcard-media${p.imgObjectFit === 'contain' ? '' : ' cp-par'}`}
        style={{ aspectRatio: wide ? '2600 / 680' : aspect, background: p.imgBg || 'var(--cp-paper)' }}>
        {src && (
          <Image src={src} alt={p.imgLabel || p.name} fill sizes={sizes}
            style={{ objectFit: p.imgObjectFit === 'contain' ? 'contain' : 'cover', objectPosition: 'center top' }} />
        )}
      </div>
      <div className="cp-pcard-body">
        <div className="cp-pcard-tags">
          <span className="cp-meta">{p.tag}</span>
          {p.comingSoon && <span className="cp-badge">Coming soon</span>}
          {spec && <span className="cp-badge">Spec pitch</span>}
        </div>
        <h3 className="cp-h3-lg" style={{ marginTop: 8 }}>
          <Link href={`/work/${p.slug}`} className="cp-stretch">{p.name}</Link>
        </h3>
        <p className="cp-p">{p.desc}</p>
        {showLists && lists.length > 0 && (
          <div className="cp-pcard-lists">
            {lists.map(([label, items]) => (
              <div key={label}>
                <p className="cp-pcard-list-label">{label}</p>
                <ul className="cp-chips cp-chips-paper">
                  {items!.map((i) => <li key={i} className="cp-chip">{i}</li>)}
                </ul>
              </div>
            ))}
          </div>
        )}
        <div className="cp-pcard-foot">
          <span>{p.year}</span>
          <span className="cp-pcard-links">
            {p.liveUrl && (
              <a href={p.liveUrl} target="_blank" rel="noopener" className="cp-pcard-live">
                Visit site<span className="cp-sr">: {p.name} (opens in a new tab)</span> <External />
              </a>
            )}
            <span className="cp-pcard-cta" aria-hidden="true">View project <Arrow /></span>
          </span>
        </div>
      </div>
    </article>
  );
}
