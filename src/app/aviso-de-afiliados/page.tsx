import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";
import { AMAZON_TAG_ES, AMAZON_TAG_US } from "@/lib/amazon";

export const metadata: Metadata = {
  title: "Aviso de Afiliados de Amazon",
  description: `Declaración de transparencia sobre enlaces de afiliado de Amazon.es y Amazon.com en ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/aviso-de-afiliados/` },
  robots: { index: true, follow: true },
};

export default function AvisoAfiliadosPage() {
  return (
    <div className="wrap max-w-4xl py-14 space-y-6 text-sm leading-relaxed text-slate-700">
      <h1 className="font-display text-3xl font-extrabold text-[#0b2239] sm:text-4xl">
        Aviso de Afiliados de Amazon — {SITE_DOMAIN}
      </h1>
      <p>
        En cumplimiento de las directrices de transparencia comercial y de las normas oficiales del
        Programa de Afiliados de Amazon, informamos a todos los visitantes de{" "}
        <strong>{SITE_DOMAIN}</strong> (propiedad de <strong>{LEGAL_OWNER.name}</strong>,
        domiciliado en <strong>{LEGAL_OWNER.address}</strong>, correo{" "}
        <a href={`mailto:${LEGAL_OWNER.email}`} className="text-[#0077b6] underline">
          {LEGAL_OWNER.email}
        </a>
        ) lo siguiente:
      </p>
      <div className="dental-card p-6 space-y-3">
        <p className="font-semibold text-[#0b2239]">
          &ldquo;En calidad de Afiliado de Amazon, {SITE_DOMAIN} obtiene ingresos por las compras
          adscritas que cumplen los requisitos aplicables.&rdquo;
        </p>
        <p>
          Los enlaces comerciales hacia productos, cabezales, cepillos eléctricos, irrigadores y
          accesorios utilizan los identificadores de seguimiento oficiales:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>
            <strong>España y Europa (Amazon.es):</strong> identificador{" "}
            <code className="font-mono">{AMAZON_TAG_ES}</code>
          </li>
          <li>
            <strong>Estados Unidos y Latinoamérica (Amazon.com):</strong> identificador{" "}
            <code className="font-mono">{AMAZON_TAG_US}</code>
          </li>
        </ul>
      </div>
      <p>
        Todos los enlaces hacia Amazon se etiquetan con{" "}
        <code className="font-mono">rel=&quot;nofollow sponsored&quot;</code>. Comprar a través de
        estos enlaces <strong>no supone ningún sobreprecio ni coste adicional</strong> para el
        usuario; el precio, las garantías y las condiciones de devolución son exactamente los mismos
        que ofrece Amazon directamente.
      </p>
      <p>
        Los precios orientativos y la disponibilidad mostrados en nuestras comparativas pueden
        variar en cualquier momento en la plataforma de Amazon. El precio y la disponibilidad
        definitivos son los que muestra Amazon en el momento exacto de completar el pedido.
      </p>
    </div>
  );
}
