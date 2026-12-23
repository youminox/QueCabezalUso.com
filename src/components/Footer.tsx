import Link from "next/link";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#081828] text-slate-300">
      <div className="wrap py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="font-display text-lg font-extrabold text-white">{SITE_DOMAIN}</p>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              Guía independiente en español especializada en compatibilidad de cabezales de recambio,
              cepillos eléctricos (Oral-B, Philips Sonicare, Xiaomi, Oclean, Bitvae), irrigadores
              bucales Waterpik, cargadores y accesorios de higiene dental.
            </p>
            <p className="mt-4 font-mono text-[11px] text-slate-400">
              Sede editorial: {LEGAL_OWNER.address}
              <br />
              Contacto:{" "}
              <a href={`mailto:${LEGAL_OWNER.email}`} className="text-[#7dd3fc] underline">
                {LEGAL_OWNER.email}
              </a>
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#7dd3fc]">
              Categorías y Herramientas
            </p>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <Link href="/compatibilidad/" className="hover:text-white">
                  🔍 Buscador Interactivo de Compatibilidad
                </Link>
              </li>
              <li>
                <Link href="/calculadora-recambios/" className="hover:text-white">
                  🧮 Calculadora de Gasto Anual en Recambios
                </Link>
              </li>
              {CLUSTERS.map((c) => (
                <li key={c.id}>
                  <Link href={`/${c.id}/`} className="hover:text-white">
                    {c.icon} {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#7dd3fc]">
              Confianza, Metodología y Legales
            </p>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <Link href="/sobre-nosotros/" className="hover:text-white">
                  Sobre Nosotros y Metodología Editorial
                </Link>
              </li>
              <li>
                <Link href="/aviso-de-afiliados/" className="hover:text-white">
                  Aviso de Afiliados de Amazon (ES y US/Latam)
                </Link>
              </li>
              <li>
                <Link href="/politica-de-privacidad/" className="hover:text-white">
                  Política de Privacidad
                </Link>
              </li>
              <li>
                <Link href="/terminos-y-condiciones/" className="hover:text-white">
                  Términos y Condiciones
                </Link>
              </li>
              <li>
                <Link href="/aviso-legal/" className="hover:text-white">
                  Aviso Legal
                </Link>
              </li>
              <li>
                <Link href="/contacto/" className="hover:text-white">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-[11px] leading-relaxed text-slate-400">
          <p>
            <strong>Aviso de Amazon Afiliados:</strong> En calidad de Afiliado de Amazon,{" "}
            {SITE_DOMAIN} obtiene ingresos por las compras adscritas que cumplen los requisitos
            aplicables en Amazon.es (España/Europa) y Amazon.com (EE. UU./Latinoamérica), sin
            ningún coste adicional para el comprador. La información tiene carácter técnico e
            informativo y no sustituye el diagnóstico ni la recomendación de un odontólogo o
            periodoncista.
          </p>
          <p className="mt-3 text-xs text-slate-300">
            © {new Date().getFullYear()} {SITE_DOMAIN}. Esta web es Propiedad de{" "}
            <Link
              href="/carlos-eden-lingan-borja/"
              className="font-semibold text-[#7dd3fc] underline decoration-[#7dd3fc]/50 underline-offset-2 hover:text-white transition-colors"
            >
              CARLOS EDEN LINGAN BORJA
            </Link>
            . Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
