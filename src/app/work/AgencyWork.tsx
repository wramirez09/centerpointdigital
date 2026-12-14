'use client';

import { useState } from 'react';
import Image from 'next/image';
import Lightbox, { useLightbox, type LightboxItem } from './[slug]/Lightbox';
import { AGENCY_WORK, type AgencyWork as Work } from './agencyWork';
import styles from './work.module.css';

/** Cover first, then the project's own images. */
const itemsFor = (w: Work): LightboxItem[] => [
  { src: w.src, label: `${w.name} · ${w.year}` },
  ...(w.gallery ?? []).map((g) => ({ src: g.src, label: `${w.name} · ${w.year}` })),
];

/** Masonry wall of earlier agency work; each tile opens that project's images in the lightbox. */
export default function AgencyWork() {
  const [items, setItems] = useState<LightboxItem[]>([]);
  const { index, open, close, step } = useLightbox(items);

  return (
    <>
      <div className="cp-masonry">
        {AGENCY_WORK.map((w) => (
          <button key={w.slug} type="button" className={`cp-zoom cp-lift ${styles.tile}`}
            onClick={() => { setItems(itemsFor(w)); open(0); }}
            aria-label={`View ${w.name} (${w.year})`}>
            <span className={styles.tileImg}>
              <Image src={w.src} alt="" width={w.width} height={w.height}
                sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 380px" />
            </span>
            <span className={styles.cap}><span>{w.name}</span><span>{w.year}</span></span>
          </button>
        ))}
      </div>
      <Lightbox items={items} index={index} onClose={close} onStep={step} />
    </>
  );
}
