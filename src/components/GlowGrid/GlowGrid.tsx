'use client';

import type { CSSProperties, PointerEvent, ReactNode } from 'react';

/**
 * A grid of cards with a soft glow that follows the mouse across them. Each card gets the
 * pointer's position as --mx/--my (in a list, the <li>, whose card inherits them); the glow
 * itself is .cp-glow in styles/cp.css.
 */
export default function GlowGrid({ as = 'div', className, style, children }: {
  as?: 'div' | 'ul'; className: string; style?: CSSProperties; children: ReactNode;
}) {
  const move = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    for (const card of Array.from(e.currentTarget.children) as HTMLElement[]) {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    }
  };
  const props = { className: `${className} cp-glow`, style, onPointerMove: move };
  return as === 'ul' ? <ul {...props}>{children}</ul> : <div {...props}>{children}</div>;
}
