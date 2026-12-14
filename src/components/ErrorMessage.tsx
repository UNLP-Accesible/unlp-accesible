'use client';

import Link from 'next/link';

export default function ErrorMessage({ reset }: { reset: () => void }) {
  return (
    <main className="container mx-auto px-4 py-16 text-center space-y-4">
      <h1 className="text-2xl font-semibold">Ocurrió un error</h1>
      <p>No pudimos mostrar esta página. Intentá de nuevo en unos minutos.</p>
      <button type="button" onClick={reset} className="underline font-semibold">
        Reintentar
      </button>
      <p>
        <Link href="/" className="underline font-semibold">
          Volver al inicio
        </Link>
      </p>
    </main>
  );
}
