import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de Privacidad",
  description: `Política de privacidad y tratamiento de datos de ${SITE_DOMAIN}, propiedad de ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/politica-de-privacidad/` },
  robots: { index: true, follow: true },
};

export default function PoliticaPrivacidadPage() {
  return (
    <div className="wrap max-w-4xl py-14 space-y-5 text-sm leading-relaxed text-slate-700">
      <h1 className="font-display text-3xl font-extrabold text-[#0b2239] sm:text-4xl">
        Política de Privacidad — {SITE_DOMAIN}
      </h1>
      <p>
        El presente sitio web <strong>{SITE_DOMAIN}</strong> pertenece a{" "}
        <strong>{LEGAL_OWNER.name}</strong>, domiciliado en <strong>{LEGAL_OWNER.address}</strong>,
        con correo electrónico de contacto{" "}
        <a href={`mailto:${LEGAL_OWNER.email}`} className="text-[#0077b6] underline">
          {LEGAL_OWNER.email}
        </a>
        .
      </p>
      <h2 className="font-display text-xl font-bold text-[#0b2239]">1. Datos recopilados</h2>
      <p>
        La navegación por nuestras guías, buscador de compatibilidad y calculadora anual no requiere
        registro ni envío de datos personales identificativos. Únicamente almacenamos de forma local
        en tu navegador tu preferencia de tienda Amazon (España o EE. UU./Latam) y, si utilizas
        voluntariamente el chat online de asistencia técnica, los mensajes enviados con un
        identificador anónimo de sesión para responder a tus dudas.
      </p>
      <h2 className="font-display text-xl font-bold text-[#0b2239]">
        2. Publicidad y Enlaces de Terceros (Google AdSense y Amazon)
      </h2>
      <p>
        {SITE_DOMAIN} muestra anuncios gestionados por Google AdSense y enlaces de afiliado hacia
        Amazon.es y Amazon.com. Estos terceros pueden emplear cookies o tecnologías similares para
        medir impresiones, prevenir fraude y atribuir compras adscritas según sus propias políticas
        de privacidad.
      </p>
      <h2 className="font-display text-xl font-bold text-[#0b2239]">
        3. Derechos del Usuario y Contacto
      </h2>
      <p>
        Puedes solicitar acceso, rectificación o eliminación de cualquier consulta registrada en el
        chat o enviada por correo escribiendo a{" "}
        <a href={`mailto:${LEGAL_OWNER.email}`} className="text-[#0077b6] underline">
          {LEGAL_OWNER.email}
        </a>
        .
      </p>
    </div>
  );
}
