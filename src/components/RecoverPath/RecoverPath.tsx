'use client';

import { useEffect } from 'react';

/**
 * Sends a mangled link to the page it was meant for. Links pasted into social
 * posts sometimes pick up trailing text, e.g.
 * "/work/spotless-carwash (https://centerpointdigital.cc/work/spotless-carwash".
 * Cut the path at the first space, bracket or quote, drop a trailing ".html"
 * or "/", and go there if it is a real page.
 */
export default function RecoverPath({ paths }: { paths: string[] }) {
  useEffect(() => {
    let raw = window.location.pathname;
    try {
      raw = decodeURIComponent(raw);
    } catch {
      // keep the raw path
    }
    const cleaned =
      raw
        .split(/[\s()[\]<>"'`,]/)[0]
        .replace(/\.html$/, '')
        .replace(/\/+$/, '') || '/';
    if (cleaned !== window.location.pathname && paths.includes(cleaned)) {
      window.location.replace(cleaned + window.location.search + window.location.hash);
    }
  }, [paths]);
  return null;
}
