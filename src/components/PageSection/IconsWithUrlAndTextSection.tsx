import Image from 'next/image';
import React, { FC } from 'react';
import { type Image as ImageType } from 'sanity';
import { contactUrlFromText, sanitizeUrl } from '@/lib/sanitize';
import { imageAlt, urlForImage } from '@/sanity/lib/utils';

interface IconWithUrlAndText {
  icon?: ImageType;
  url: string;
  text?: string;
}

interface IconsWithUrlAndTextSectionProps {
  icons?: IconWithUrlAndText[];
  maxItemsPerRow?: number;
  color?: string;
  backgroundColor?: string;
}

/** Accessible name for an icon-only link when the editor did not provide one. */
const linkName = (url: string): string => {
  if (url.startsWith('mailto:')) return 'Enviar correo';
  if (url.startsWith('tel:')) return 'Llamar por teléfono';
  try {
    return `Enlace a ${new URL(url).hostname.replace(/^www\./, '')}`;
  } catch {
    return 'Enlace';
  }
};

const IconsWithUrlAndTextSection: FC<IconsWithUrlAndTextSectionProps> = ({
  icons,
  maxItemsPerRow,
  color,
  backgroundColor,
}) => {
  if (!icons?.length) return null;

  const hasText = icons.some((item) => item.text);

  // Calculate grid template columns style based on maxItemsPerRow
  const gridTemplateColumns = hasText ? 'repeat(1, minmax(0, 1fr))' : `repeat(${maxItemsPerRow || 2}, minmax(0, 1fr))`;

  return (
    <div style={{ color, backgroundColor }} className="p-6 rounded-lg h-full">
      <div className={`grid ${hasText ? 'gap-5' : 'gap-10'}`} style={{ gridTemplateColumns }}>
        {icons.map((item, index) => {
          const iconSrc = item.icon ? urlForImage(item.icon)?.url() : undefined;
          const safeUrl = sanitizeUrl(item.url) || contactUrlFromText(item.text);
          const Tag = safeUrl ? 'a' : 'div';
          const fallbackAlt = item.text || !safeUrl ? '' : linkName(safeUrl);
          return (
            <Tag
              key={index}
              {...(safeUrl ? { href: safeUrl, rel: 'noopener noreferrer' } : {})}
              style={{ color, backgroundColor }}
              className="flex flex-col items-center justify-center text-lg font-semibold rounded-lg transition duration-300 ease-in-out"
            >
              {iconSrc ? (
                <span className="flex justify-center items-center" style={{ height: '65px', width: '65px' }}>
                  <Image
                    src={iconSrc}
                    alt={imageAlt(item.icon, fallbackAlt)}
                    width={65}
                    height={65}
                    style={{ objectFit: 'contain' }}
                  />
                </span>
              ) : (
                fallbackAlt && <span className="text-center">{fallbackAlt}</span>
              )}
              {item.text && <span className="mt-2 text-center">{item.text}</span>}
            </Tag>
          );
        })}
      </div>
    </div>
  );
};

export default IconsWithUrlAndTextSection;
