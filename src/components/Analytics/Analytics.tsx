'use client';

import { useEffect, useState } from 'react';
import { GoogleAnalytics } from '@next/third-parties/google';

const GA_ID = 'G-K5DQ259S4B';

/** Only the live site is measured: localhost and Cloudflare preview deploys are not. */
const LIVE_HOSTS = new Set(['centerpointdigital.cc', 'www.centerpointdigital.cc']);

/**
 * Visit any page with ?notrack once on a browser to stop counting your own
 * visits from it (?track turns it back on). The choice is kept in localStorage.
 */
const OPT_OUT_KEY = 'cp-notrack';

function shouldTrack(): boolean {
  if (!LIVE_HOSTS.has(window.location.hostname)) return false;
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.has('notrack')) window.localStorage.setItem(OPT_OUT_KEY, '1');
    if (params.has('track')) window.localStorage.removeItem(OPT_OUT_KEY);
    return window.localStorage.getItem(OPT_OUT_KEY) !== '1';
  } catch {
    // Storage blocked: fall back to the host check alone.
    return true;
  }
}

export default function Analytics() {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => setEnabled(shouldTrack()), []);
  return enabled ? <GoogleAnalytics gaId={GA_ID} /> : null;
}
