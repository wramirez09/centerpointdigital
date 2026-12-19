import type { ReactNode } from 'react';

/** Line icons for the services, keyed by slug. Decorative: the service name always sits beside them. */
const ICONS: Record<string, ReactNode> = {
  'web-design-development': <><rect x="2.5" y="4" width="19" height="16" rx="2.5" /><path d="M2.5 9h19" /><path d="M9.5 12.5l-2 2 2 2M14.5 12.5l2 2-2 2" /></>,
  'mobile-apps': <><rect x="6.5" y="2" width="11" height="20" rx="2.5" /><path d="M11 18h2" /></>,
  'ai-rag-applications': <><path d="M11 3l1.8 4.7 4.7 1.8-4.7 1.8L11 16l-1.8-4.7L4.5 9.5l4.7-1.8z" /><path d="M18.5 14l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" /></>,
  'branding-identity': <><path d="M12 19l7-7 3 3-7 7-3-3z" /><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" /><path d="M2 2l7.6 7.6" /><circle cx="11" cy="11" r="2" /></>,
  'seo-digital-marketing': <><circle cx="11" cy="11" r="7.5" /><path d="M21 21l-4.2-4.2" /><path d="M7.5 13l2.2-2.2 2 1.5 2.8-3.3" /></>,
  'ui-ux-design': <><rect x="3" y="3" width="18" height="18" rx="2.5" /><path d="M3 9h18M9 21V9" /></>,
  'social-media-management': <path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.5 8.5 0 0 1-3.8-.9L3 21l1.9-5.2A8.5 8.5 0 1 1 21 11.5z" />,
};

export default function ServiceIcon({ slug }: { slug: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[slug]}
    </svg>
  );
}
