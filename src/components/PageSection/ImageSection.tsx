import { getImageDimensions } from '@sanity/asset-utils';
import Image from 'next/image';
import React, { FC } from 'react';
import { type Image as ImageType } from 'sanity';
import { imageAlt, urlForImage } from '@/sanity/lib/utils';

interface ImageSectionProps {
  image?: ImageType;
  contentWidth: boolean;
  color?: string;
  backgroundColor?: string;
}

const ImageSection: FC<ImageSectionProps> = ({ image, contentWidth, color, backgroundColor }) => {
  const imageSrc = image ? urlForImage(image)?.url() : undefined;
  if (!imageSrc) return null;

  const { width, height } = getImageDimensions(imageSrc);
  return (
    <div style={{ color, backgroundColor }}>
      <Image
        alt={imageAlt(image)}
        src={imageSrc}
        width={width}
        height={height}
        className={contentWidth ? 'mx-auto px-6 lg:max-w-7xl lg:px-8' : 'w-full'}
      />
    </div>
  );
};

export default ImageSection;
