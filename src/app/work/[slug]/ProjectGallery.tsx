'use client';

import Image from 'next/image';
import type { GalleryItem } from '../projects';
import Lightbox, { useLightbox, type LightboxItem } from './Lightbox';
import styles from './centerpointProject.module.css';

/**
 * Gallery entries that can open in the lightbox; placeholders stay inert.
 * `thumb` keeps the grid image so a click can find its lightbox entry even
 * when that entry shows a full-page capture instead.
 */
export function viewableItems(gallery: GalleryItem[]): (LightboxItem & { thumb: string })[] {
  return gallery.flatMap((g) => {
    if (!g.src) return [];
    return [g.fullPage
      ? { thumb: g.src, src: g.fullPage.src, label: `${g.label} — full page`, fullPage: g.fullPage }
      : { thumb: g.src, src: g.src, label: g.label }];
  });
}

function Thumb({ img, aspect, sizes, onOpen }: { img: GalleryItem; aspect: string; sizes: string; onOpen: () => void }) {
  const fit = img.fit ?? 'cover';
  if (!img.src) {
    return (
      <div className={styles.frame} style={{ aspectRatio: aspect, background: img.bg, cursor: 'default' }}>
        <span className={styles.placeholder}>{img.label}</span>
      </div>
    );
  }
  return (
    <button type="button" className={styles.frame} onClick={onOpen} aria-label={`View larger: ${img.label}`}
      style={{ aspectRatio: aspect, background: fit === 'contain' ? 'var(--cp-paper)' : img.bg }}>
      <span className={fit === 'contain' ? styles.inset : styles.fill}>
        <Image src={img.src} alt={img.label} fill sizes={sizes}
          style={{ objectFit: fit, objectPosition: fit === 'contain' ? 'center' : 'center top' }} />
      </span>
    </button>
  );
}

/** Two-up grid of screens. Wide screens take the full row, as does a last odd one. */
export default function ProjectGallery({ gallery }: { gallery: GalleryItem[] }) {
  const items = viewableItems(gallery);
  const lb = useLightbox(items);
  const standard = gallery.filter((g) => g.size !== 'wide');
  const lastStandard = standard[standard.length - 1];

  return (
    <>
      <div className="cp-g2">
        {gallery.map((g, i) => {
          const span = g.size === 'wide' || (g === lastStandard && standard.length % 2 === 1);
          return (
            <figure key={i} className={`${styles.figure} cp-reveal${span ? ' cp-span2' : ''}`}>
              <Thumb img={g} aspect={span ? '16 / 9' : '4 / 3'}
                sizes={span ? '(max-width: 1000px) 100vw, 1160px' : '(max-width: 640px) 100vw, 580px'}
                onOpen={() => lb.open(items.findIndex((it) => it.thumb === g.src))} />
              <figcaption className="cp-figcap">{g.label}</figcaption>
            </figure>
          );
        })}
      </div>
      <Lightbox items={items} index={lb.index} onClose={lb.close} onStep={lb.step} />
    </>
  );
}
