import React, { FC } from 'react';
import { sanitizeUrl } from '@/lib/sanitize';

interface ExternalLinkSectionProps {
  text: string;
  url: string;
  color?: string;
  backgroundColor?: string;
}

const ExternalLinkSection: FC<ExternalLinkSectionProps> = ({ text, url, color, backgroundColor }) => {
  const safeUrl = sanitizeUrl(url);
  const Tag = safeUrl ? 'a' : 'div';

  return (
    <Tag
      {...(safeUrl ? { href: safeUrl, rel: 'noopener noreferrer' } : {})}
      style={{ color, backgroundColor }}
      className="flex flex-row items-center p-5 rounded-lg transition duration-300 ease-in-out min-h-[97px]"
    >
      <span className="flex-1 block text-lg text-center font-semibold">{text}</span>
    </Tag>
  );
};

export default ExternalLinkSection;
