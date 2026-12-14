import type { Metadata } from 'next';
import NotFoundMessage from '@/components/NotFoundMessage';
import './globals.css';

export const metadata: Metadata = {
  title: 'Página no encontrada | UNLP AcceSÍble',
};

export default function GlobalNotFound() {
  return (
    <html lang="es-AR">
      <body>
        <NotFoundMessage />
      </body>
    </html>
  );
}
