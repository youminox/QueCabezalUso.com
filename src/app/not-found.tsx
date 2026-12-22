import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-20 text-center">
      <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#0077b6]">
        Error 404
      </p>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-[#0b2239] sm:text-5xl">
        No encontramos esa guía o cabezal
      </h1>
      <p className="mx-auto mt-3 max-w-lg text-sm text-[#476078]">
        Usa nuestro buscador interactivo de compatibilidad o explora la biblioteca de guías
        activas de QueCabezalUso.com.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href="/compatibilidad/"
          className="rounded-xl bg-[#ea580c] px-5 py-2.5 font-display text-sm font-extrabold text-white"
        >
          Ir al Buscador de Compatibilidad
        </Link>
        <Link
          href="/"
          className="rounded-xl border border-[#bcd4e6] bg-white px-5 py-2.5 font-display text-sm font-bold text-[#0b2239]"
        >
          Volver al Inicio
        </Link>
      </div>
    </div>
  );
}
