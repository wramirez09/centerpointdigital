'use client';

import type { PointerEvent, ReactNode } from 'react';

/**
 * A grid of cards with a soft glow that follows the mouse across them. Each card gets the
 * pointer's position as --mx/--my; the glow itself is .cp-glow in styles/cp.css.
 */
export default function GlowGrid({ className, children }: { className: string; children: ReactNode }) {
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    for (const card of Array.from(e.currentTarget.children) as HTMLElement[]) {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    }
  };
  return <div className={`${className} cp-glow`} onPointerMove={move}>{children}</div>;
}
