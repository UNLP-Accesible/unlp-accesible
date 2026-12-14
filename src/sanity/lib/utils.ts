import { createImageUrlBuilder } from '@sanity/image-url';
import { type Image as ImageType, type ImageUrlBuilder } from 'sanity';

import { dataset, projectId } from '@/sanity/env';
import { ColorRGB } from './queries';

const imageBuilder = createImageUrlBuilder({
  projectId: projectId || '',
  dataset: dataset || '',
});

export const urlForImage = (source: ImageType, quality?: number): ImageUrlBuilder | undefined => {
  if (!source?.asset) {
    return undefined;
  }

  return imageBuilder
    ?.image(source)
    .auto('format')
    .fit('max')
    .quality(quality ?? 100);
};

export function resolveHref(documentType?: string, slug?: string): string | undefined {
  switch (documentType) {
    case 'page':
      if (slug === 'home-page') return '/';
      return slug ? `/pages/${slug}` : undefined;
    default:
      console.warn('Invalid document type:', documentType);
      return undefined;
  }
}

export const colorObjectToRgba = ({ r, g, b, a }: ColorRGB): string => {
  return `rgba(${r}, ${g}, ${b}, ${a})`;
};

/**
 * Alternative text for a CMS image: the editor's `alt` field, then the asset metadata, then the fallback.
 * An empty result marks the image as decorative.
 */
export const imageAlt = (source: ImageType | undefined, fallback = ''): string => {
  const image = source as (ImageType & { alt?: string; asset?: { altText?: string } }) | undefined;
  return image?.alt?.trim() || image?.asset?.altText?.trim() || fallback;
};
