'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import YarLightbox, { type RenderSlideProps, type Slide } from 'yet-another-react-lightbox';
import Captions from 'yet-another-react-lightbox/plugins/captions';
import Counter from 'yet-another-react-lightbox/plugins/counter';
import Zoom from 'yet-another-react-lightbox/plugins/zoom';
import 'yet-another-react-lightbox/styles.css';
import 'yet-another-react-lightbox/plugins/captions.css';
import 'yet-another-react-lightbox/plugins/counter.css';
import styles from './centerpointProject.module.css';

export interface LightboxItem {
  src: string
  label: string
  /** Set for a full-page capture: shown at full width and scrolled, not shrunk to fit. */
  fullPage?: { width: number; height: number }
}

// A full-page capture is its own slide type: it scrolls instead of shrinking to fit.
declare module 'yet-another-react-lightbox' {
  interface SlidePage extends GenericSlide {
    type: 'page'
    src: string
    alt: string
    width: number
    height: number
  }
  interface SlideTypes {
    page: SlidePage
  }
}

/** Open/close state for a lightbox: `index` is the open slide, or null when it's closed. */
export function useLightbox() {
  const [index, setIndex] = useState<number | null>(null);
  const close = useCallback(() => setIndex(null), []);
  return { index, open: setIndex, close };
}

// Vertical scrolling stays native (touch-action pan-y on the scroller), so a page scrolls by wheel,
// touch or keyboard while a sideways swipe still moves to the next slide.
function renderSlide({ slide, rect }: RenderSlideProps) {
  if (slide.type !== 'page') return undefined;   // images use the library's own slide, with zoom
  return (
    <div key={slide.src} className={styles.lbPage} tabIndex={0} aria-label={`${slide.alt}, full page`}
      style={{ width: Math.min(rect.width, 1280), height: rect.height }}>
      <Image src={slide.src} alt={slide.alt} width={slide.width} height={slide.height}
        sizes="(max-width: 1280px) 100vw, 1280px" style={{ width: '100%', height: 'auto', display: 'block' }} />
    </div>
  );
}

const NONE = () => null;

/**
 * The site's lightbox: yet-another-react-lightbox, with swipe, pinch and wheel zoom on images,
 * a counter and the item's label as its caption. It keeps focus inside while open and hands it
 * back to whatever opened it on close.
 */
export default function Lightbox({ items, index, onClose, onIndex }: {
  items: LightboxItem[];
  index: number | null;
  onClose: () => void;
  onIndex: (i: number) => void;
}) {
  // Zoom needs each image's size, which the items don't carry: read it once the lightbox opens.
  const isOpen = index !== null;
  const [sizes, setSizes] = useState<Record<string, { width: number; height: number }>>({});
  useEffect(() => {
    if (!isOpen) return;
    let live = true;
    for (const it of items) {
      if (it.fullPage) continue;
      const img = new window.Image();
      img.onload = () => {
        if (!live || !img.naturalWidth) return;
        setSizes((d) => (d[it.src] ? d : { ...d, [it.src]: { width: img.naturalWidth, height: img.naturalHeight } }));
      };
      img.src = it.src;
    }
    return () => { live = false; };
  }, [isOpen, items]);

  const slides = useMemo<Slide[]>(() => items.map((it) => (it.fullPage
    ? { type: 'page', src: it.src, alt: it.label, width: it.fullPage.width, height: it.fullPage.height, description: it.label }
    : { src: it.src, alt: it.label, description: it.label, ...sizes[it.src] })), [items, sizes]);
  const single = items.length < 2;

  return (
    <YarLightbox
      className={styles.lb}
      open={isOpen}
      index={index ?? 0}
      close={onClose}
      slides={slides}
      on={{ view: ({ index: i }) => onIndex(i) }}
      plugins={[Captions, Counter, Zoom]}
      captions={{ showToggle: false, descriptionMaxLines: 2 }}
      counter={{ separator: ' / ' }}
      zoom={{ maxZoomPixelRatio: 2, maxZoom: (slide) => (slide.type === 'page' ? 1 : undefined) }}
      controller={{ closeOnBackdropClick: true }}
      carousel={{ finite: single }}
      labels={{ Previous: 'Previous image', Next: 'Next image', Lightbox: 'Image viewer' }}
      render={{ slide: renderSlide, ...(single ? { buttonPrev: NONE, buttonNext: NONE } : {}) }}
    />
  );
}
