import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contacto",
  description: `Contacta con el equipo editorial de ${SITE_DOMAIN} para corregir compatibilidades o resolver dudas.`,
  alternates: { canonical: `${SITE_URL}/contacto/` },
  robots: { index: true, follow: true },
};

export default function ContactoPage() {
  return (
    <div className="wrap max-w-3xl py-14 space-y-6 text-sm leading-relaxed text-slate-700">
      <h1 className="font-display text-3xl font-extrabold text-[#0b2239] sm:text-4xl">
        Contacto — {SITE_DOMAIN}
      </h1>
      <p>
        ¿Tienes un modelo poco común de cepillo eléctrico o irrigador que no aparece en nuestro
        buscador, deseas reportar una actualización de compatibilidad o plantear una consulta legal
        o editorial? Escríbenos directamente:
      </p>
      <div className="dental-card p-6 space-y-2">
        <p>
          <strong>Responsable editorial:</strong> {LEGAL_OWNER.name}
        </p>
        <p>
          <strong>Ubicación:</strong> {LEGAL_OWNER.address}
        </p>
        <p>
          <strong>Correo electrónico oficial:</strong>{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#0077b6] underline">
            {LEGAL_OWNER.email}
          </a>
        </p>
      </div>
      <p>
        Para respuestas instantáneas sobre qué cabezal o cargador encaja en tu cepillo, utiliza
        nuestro{" "}
        <Link href="/compatibilidad/" className="font-semibold text-[#0077b6] underline">
          Buscador Interactivo de Compatibilidad
        </Link>{" "}
        o el botón de chat IA en la esquina inferior derecha.
      </p>
    </div>
  );
}
