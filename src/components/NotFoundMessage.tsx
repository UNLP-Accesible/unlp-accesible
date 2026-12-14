import Link from 'next/link';

export default function NotFoundMessage() {
  return (
    <main className="container mx-auto px-4 py-16 text-center space-y-4">
      <h1 className="text-2xl font-semibold">Página no encontrada</h1>
      <p>La página que buscás no existe o cambió de dirección.</p>
      <p>
        <Link href="/" className="underline font-semibold">
          Volver al inicio
        </Link>
      </p>
    </main>
  );
}
