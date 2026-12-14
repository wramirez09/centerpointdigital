import type { Metadata } from 'next';
import { SITE } from '@/components/site';

const OG_IMAGE = { url: '/images/og/centerpoint-og.png', width: 1200, height: 630, alt: 'CenterPoint Digital: websites, apps and AI that ship in weeks, not months.' };

/** Title, description, canonical URL and social cards for one page. */
export function pageMeta({ title, description, path, image }: {
  title: string;
  description: string;
  path: string;
  /** A page-specific social image (e.g. a project screenshot); defaults to the site card. */
  image?: { url: string; width?: number; height?: number; alt: string };
}): Metadata {
  const images = [image ?? OG_IMAGE];
  return {
    metadataBase: new URL(SITE.url),
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', url: path, siteName: SITE.name, locale: 'en_US', title, description, images },
    twitter: { card: 'summary_large_image', title, description, images: images.map((i) => i.url) },
  };
}

/** Serializes JSON-LD for a <script> tag, escaping "<" so content can't close the tag. */
export function jsonLd(data: object) {
  return { __html: JSON.stringify(data).replace(/</g, '\\u003c') };
}
