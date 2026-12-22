import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Términos y Condiciones de Uso",
  description: `Condiciones generales de uso de ${SITE_DOMAIN}, titularidad de ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/terminos-y-condiciones/` },
  robots: { index: true, follow: true },
};

export default function TerminosCondicionesPage() {
  return (
    <div className="wrap max-w-4xl py-14 space-y-5 text-sm leading-relaxed text-slate-700">
      <h1 className="font-display text-3xl font-extrabold text-[#0b2239] sm:text-4xl">
        Términos y Condiciones — {SITE_DOMAIN}
      </h1>
      <p>
        El acceso y uso del sitio web <strong>{SITE_DOMAIN}</strong>, titularidad de{" "}
        <strong>{LEGAL_OWNER.name}</strong>, domiciliado en <strong>{LEGAL_OWNER.address}</strong>{" "}
        (correo:{" "}
        <a href={`mailto:${LEGAL_OWNER.email}`} className="text-[#0077b6] underline">
          {LEGAL_OWNER.email}
        </a>
        ), implica la aceptación de las siguientes condiciones generales.
      </p>
      <h2 className="font-display text-xl font-bold text-[#0b2239]">
        1. Naturaleza informativa y exención médica
      </h2>
      <p>
        Las comparativas de cabezales, cepillos eléctricos, irrigadores bucales, herramientas de
        compatibilidad y calculadoras de gasto anual se ofrecen con carácter informativo y técnico.
        No constituyen asesoramiento médico ni odontológico personalizado. Ante sangrado persistente,
        dolor dental, periodontitis o dudas clínicas, consulta siempre con tu odontólogo.
      </p>
      <h2 className="font-display text-xl font-bold text-[#0b2239]">
        2. Marcas comerciales y propiedad intelectual
      </h2>
      <p>
        Oral-B, Braun, Philips Sonicare, Waterpik, Xiaomi, Oclean, Panasonic, Cecotec, Bitvae, TePe
        y demás marcas citadas pertenecen a sus respectivos propietarios y se mencionan únicamente
        con fines descriptivos y de identificación de compatibilidad. Los textos, tablas, software y
        herramientas interactivas de {SITE_DOMAIN} son propiedad de {LEGAL_OWNER.name}.
      </p>
      <h2 className="font-display text-xl font-bold text-[#0b2239]">
        3. Compras en plataformas externas
      </h2>
      <p>
        {SITE_DOMAIN} no vende productos directamente ni gestiona cobros o envíos. Toda transacción
        se realiza directamente en Amazon.es o Amazon.com bajo sus propios términos y garantías.
      </p>
    </div>
  );
}
