'use client';

import dynamic from 'next/dynamic';
import config from '../../../../../sanity.config';

// The Studio and some of its plugins read `window` while rendering, so it is rendered in the browser only.
const NextStudio = dynamic(() => import('next-sanity/studio').then((mod) => mod.NextStudio), { ssr: false });

export default function Studio() {
  return <NextStudio config={config} />;
}
