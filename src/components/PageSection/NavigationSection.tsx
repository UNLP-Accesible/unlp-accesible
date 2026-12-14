'use client';

import Image from 'next/image';
import Link from 'next/link';
import { type Image as ImageType } from 'sanity';
import { NavigationItem } from '@/sanity/lib/queries';
import { imageAlt, resolveHref, urlForImage } from '@/sanity/lib/utils';

interface NavigationSectionProps {
  title: string;
  items: NavigationItem[];
  logo?: ImageType;
}

const NavigationSection: React.FC<NavigationSectionProps> = ({ title: _, items, logo }) => {
  const logoSrc = logo ? urlForImage(logo)?.url() : '';

  return (
    <nav aria-label="Principal" className="flex items-center space-x-4">
      {logoSrc && (
        <Link href="/" className="flex-shrink-0">
          <Image src={logoSrc} alt={imageAlt(logo, 'Inicio')} width={75} height={75} />
        </Link>
      )}
      <div className="flex flex-wrap gap-x-4 gap-y-2">
        {items?.map((item, index) => {
          const href = item.page?.slug ? resolveHref('page', item.page.slug) : undefined;
          const className = 'text-lg font-semibold rounded-lg transition duration-300 ease-in-out';
          return href ? (
            <Link key={`nav-item-${index}`} href={href} className={className}>
              {item.text}
            </Link>
          ) : (
            <span key={`nav-item-${index}`} className={className}>
              {item.text}
            </span>
          );
        })}
      </div>
    </nav>
  );
};

export default NavigationSection;
