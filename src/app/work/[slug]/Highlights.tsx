'use client';

import Image from 'next/image';
import type { Highlight } from '../projects';
import { Check } from '@/components/Icons/Icons';
import Lightbox, { useLightbox, type LightboxItem } from './Lightbox';
import styles from './centerpointProject.module.css';

/** Lightbox entries for highlight screens; the hero lightbox appends these too. */
export function highlightItems(highlights: Highlight[]): LightboxItem[] {
  return highlights.map((h) =>
    h.image.fullPage
      ? { src: h.image.fullPage.src, label: `${h.image.label} — full page`, fullPage: h.image.fullPage }
      : { src: h.image.src, label: h.image.label },
  );
}

/**
 * Callout blocks for the parts of a project worth singling out (e.g. a public
 * API or MCP server): copy on one side, a screen on the other, alternating.
 * A screen opens its full page in the lightbox when one is given.
 */
export default function Highlights({ highlights }: { highlights: Highlight[] }) {
  const items = highlightItems(highlights);
  const lb = useLightbox(items);

  return (
    <>
      <div className={styles.highlightList}>
        {highlights.map((h, i) => (
          <article key={h.heading} className={`${styles.highlight} ${i % 2 ? styles.highlightFlip : ''} cp-reveal`}>
            <div className={styles.highlightCopy}>
              <p className="cp-eyebrow">{h.eyebrow}</p>
              <h3 className="cp-h3-xl">{h.heading}</h3>
              <p className={styles.highlightBody}>{h.body}</p>
              <ul className="cp-checks">
                {h.points.map((p) => <li key={p}><Check />{p}</li>)}
              </ul>
              {h.tags && (
                <ul className="cp-chips cp-chips-paper" style={{ marginTop: 20 }}>
                  {h.tags.map((t) => <li key={t} className="cp-chip">{t}</li>)}
                </ul>
              )}
            </div>
            <figure className={styles.highlightFigure}>
              <button type="button" className={styles.frame} onClick={() => lb.open(i)}
                style={{ aspectRatio: h.image.width && h.image.height ? `${h.image.width} / ${h.image.height}` : '16 / 10' }}
                aria-label={`View ${h.image.fullPage ? 'full page' : 'larger'}: ${h.image.label}`}>
                <span className={styles.fill}>
                  <Image src={h.image.src} alt={h.image.label} fill sizes="(max-width: 1000px) 100vw, 640px"
                    style={{ objectFit: 'cover', objectPosition: 'top center' }} />
                </span>
              </button>
              <figcaption className="cp-figcap">{h.image.label}</figcaption>
            </figure>
          </article>
        ))}
      </div>
      <Lightbox items={items} index={lb.index} onClose={lb.close} onStep={lb.step} />
    </>
  );
}
