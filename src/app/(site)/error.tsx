'use client';

import ErrorMessage from '@/components/ErrorMessage';

export default function SiteError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <ErrorMessage reset={reset} />;
}
