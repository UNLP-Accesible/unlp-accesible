'use client';

import ErrorMessage from '@/components/ErrorMessage';
import './globals.css';

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="es-AR">
      <body>
        <ErrorMessage reset={reset} />
      </body>
    </html>
  );
}
