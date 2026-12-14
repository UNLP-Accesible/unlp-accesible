'use client';

import { QueryResponseInitial, useQuery } from '@sanity/react-loader';
import { Page, pageBySlugQuery, SiteSettings, siteSettingsQuery } from '@/sanity/lib/queries';
import PageContent from './PageContent';

export default function PagePreview({
  initial,
  siteSettings,
}: {
  initial: QueryResponseInitial<Page>;
  siteSettings: QueryResponseInitial<SiteSettings>;
}) {
  const { data } = useQuery<Page>(pageBySlugQuery, { slug: initial.data?.slug ?? '' }, { initial });
  const { data: siteSettingsData } = useQuery<SiteSettings>(siteSettingsQuery, {}, { initial: siteSettings });

  return data ? (
    <PageContent page={data} siteSettings={siteSettingsData} />
  ) : (
    <main className="bg-red-100">No se encontró la página</main>
  );
}
