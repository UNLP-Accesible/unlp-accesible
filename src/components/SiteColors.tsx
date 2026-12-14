'use client';

import { useEffect } from 'react';
import { ColorsSchema } from '@/sanity/lib/queries';

const SiteColors = ({ colors }: { colors: ColorsSchema }) => {
  useEffect(() => {
    if (colors) {
      const root = document.documentElement;
      if (colors.brand?.hex) root.style.setProperty('--color-brand', colors.brand.hex);
      if (colors.dark?.hex) root.style.setProperty('--color-dark', colors.dark.hex);
      if (colors.white?.hex) root.style.setProperty('--color-white', colors.white.hex);
    }
  }, [colors]);

  return null;
};

export default SiteColors;
