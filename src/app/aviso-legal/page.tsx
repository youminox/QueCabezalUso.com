import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Aviso Legal",
  description: `Información legal identificativa del titular de ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/aviso-legal/` },
  robots: { index: true, follow: true },
};

export default function AvisoLegalPage() {
  return (
    <div className="wrap max-w-4xl py-14 space-y-5 text-sm leading-relaxed text-slate-700">
      <h1 className="font-display text-3xl font-extrabold text-[#0b2239] sm:text-4xl">
        Aviso Legal — {SITE_DOMAIN}
      </h1>
      <div className="dental-card p-6 space-y-2">
        <p>
          <strong>Sitio web:</strong> {SITE_DOMAIN} ({SITE_URL})
        </p>
        <p>
          <strong>Titular responsable:</strong> {LEGAL_OWNER.name}
        </p>
        <p>
          <strong>Domicilio:</strong> {LEGAL_OWNER.address}
        </p>
        <p>
          <strong>Correo electrónico:</strong>{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="text-[#0077b6] underline">
            {LEGAL_OWNER.email}
          </a>
        </p>
      </div>
      <p>
        {SITE_DOMAIN} es un portal editorial especializado en higiene bucodental, compatibilidad de
        recambios para cepillos eléctricos e irrigadores bucales y análisis independientes de
        productos disponibles en Amazon.es y Amazon.com.
      </p>
    </div>
  );
}
