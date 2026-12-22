import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sobre Nosotros y Metodología Editorial",
  description: `Conoce cómo investigamos compatibilidades de cabezales, cepillos eléctricos e irrigadores en ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/sobre-nosotros/` },
  robots: { index: true, follow: true },
};

export default function SobreNosotrosPage() {
  return (
    <div className="wrap max-w-4xl py-14 space-y-6">
      <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#0077b6]">
        E-E-A-T · Transparencia Editorial
      </p>
      <h1 className="font-display text-3xl font-extrabold text-[#0b2239] sm:text-5xl">
        Sobre Nosotros y Cómo Evaluamos Cada Producto en {SITE_DOMAIN}
      </h1>
      <p className="text-base leading-relaxed text-slate-700">
        <strong>{SITE_DOMAIN}</strong> es una guía técnica independiente en español dedicada a
        resolver uno de los problemas más habituales en la higiene dental moderna: identificar qué
        cabezales de recambio, boquillas de irrigador y cargadores son realmente compatibles con
        cada marca y modelo, así como calcular el coste anual real de mantener cada equipo.
      </p>

      <div className="dental-card p-6 space-y-4">
        <h2 className="font-display text-xl font-extrabold text-[#0b2239]">
          Nuestra Metodología de Investigación y Evaluación
        </h2>
        <ul className="space-y-2.5 text-sm text-slate-700 list-disc pl-5">
          <li>
            <strong>Verificación por código de fabricante:</strong> Contrastamos referencias
            oficiales impresas en los dispositivos (códigos <em>Type</em> de Braun Oral-B como 3756,
            3758, 3767, cargadores 3757 vs 3768, códigos HX de Philips Sonicare, boquillas Waterpik
            serie 100E y referencias Xiaomi/Oclean) para evitar compras incompatibles.
          </li>
          <li>
            <strong>Coste total de propiedad (TCO a 3 años):</strong> Evaluamos no solo el precio de
            compra del mango, sino el coste recurrente de renovar cabezales cada 3 meses y boquillas
            cada 3–6 meses en packs de Amazon.
          </li>
          <li>
            <strong>Criterio clínico y honestidad en pros/contras:</strong> Diferenciamos entre
            cabezales originales (con filamentos indicadores CleanMaximiser o chip NFC BrushSync) y
            alternativas compatibles económicas, señalando siempre las limitaciones mecánicas, de
            voltaje (110V vs 220-240V) o de abrasividad RDA.
          </li>
          <li>
            <strong>Independencia comercial:</strong> Ninguna marca paga por aparecer en nuestros
            rankings. Mantenemos el proyecto mediante Google AdSense y el Programa de Afiliados de
            Amazon en España y EE. UU./Latinoamérica.
          </li>
        </ul>
      </div>

      <div className="rounded-2xl border border-[#d6e4ee] bg-white p-6 text-sm text-slate-700">
        <h2 className="font-display text-lg font-extrabold text-[#0b2239]">Titularidad del Sitio</h2>
        <p className="mt-2">
          El dominio <strong>{SITE_DOMAIN}</strong> pertenece a{" "}
          <strong>{LEGAL_OWNER.name}</strong>, domiciliado en <strong>{LEGAL_OWNER.address}</strong>
          , con correo electrónico oficial de contacto{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#0077b6] underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
        <p className="mt-2 text-xs text-slate-500">
          Aviso sanitario: el contenido publicado en {SITE_DOMAIN} tiene fines estrictamente
          informativos y técnicos sobre dispositivos de higiene oral; no sustituye la evaluación ni
          el tratamiento de un odontólogo o periodoncista colegiado.
        </p>
      </div>
    </div>
  );
}
