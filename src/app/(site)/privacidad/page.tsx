import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacidad | UNLP AcceSÍble',
  description: 'Cómo trata este sitio tus datos personales.',
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-10 space-y-6">
      <h1 className="text-2xl font-semibold">Aviso de privacidad</h1>
      <section className="space-y-2">
        <h2 className="text-xl font-semibold">Formulario de contacto</h2>
        <p>
          El sitio no guarda ni envía por su cuenta los datos que escribís en el formulario: se abre tu programa de
          correo con el mensaje preparado y vos decidís si enviarlo. Si lo enviás, la Comisión recibe tu correo y usa
          esos datos solo para responder la consulta.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="text-xl font-semibold">Videos y servicios externos</h2>
        <p>
          Los videos se muestran desde el dominio de privacidad mejorada de YouTube (youtube-nocookie.com). Al cargarlos
          o reproducirlos, Google recibe datos técnicos como tu dirección IP. El contenido y las imágenes se administran
          con Sanity.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="text-xl font-semibold">Datos técnicos</h2>
        <p>
          El sitio no usa herramientas de analítica ni cookies publicitarias. El servidor puede registrar datos técnicos
          de cada visita por razones de seguridad. Tu navegador puede guardar copias de páginas para mostrarlas sin
          conexión.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="text-xl font-semibold">Tus derechos</h2>
        <p>
          Podés pedir acceder, rectificar o suprimir tus datos (Ley 25.326) escribiendo a{' '}
          <a href="mailto:discapacidad.unlp@gmail.com" className="underline">
            discapacidad.unlp@gmail.com
          </a>
          .
        </p>
      </section>
      <p>
        <Link href="/" className="underline font-semibold">
          Volver al inicio
        </Link>
      </p>
    </main>
  );
}
