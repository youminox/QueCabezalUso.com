import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

const CANONICAL_URL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: `Carlos Eden Lingan Borja (Charlie Lingan) — Propietario de ${SITE_DOMAIN}`,
  description:
    "Página oficial de titularidad y dirección editorial de QueCabezalUso.com. Conoce a Carlos Eden Lingan Borja (Charlie Lingan), nuestra guía de cabezales de recambio, su trayectoria empresarial y contacto directo.",
  alternates: { canonical: CANONICAL_URL },
  openGraph: {
    type: "profile",
    locale: "es_ES",
    url: CANONICAL_URL,
    title: `Carlos Eden Lingan Borja — Fundador y Director de ${SITE_DOMAIN}`,
    description:
      "Transparencia editorial E-E-A-T de QueCabezalUso.com: propietario legal, propósito técnico en recambios dentales, marcas fundadas y contacto oficial.",
  },
  robots: { index: true, follow: true },
};

const profileSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: CANONICAL_URL,
  name: `Carlos Eden Lingan Borja — Propietario y Responsable Editorial de ${SITE_DOMAIN}`,
  inLanguage: "es",
  isPartOf: {
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
  },
  mainEntity: {
    "@type": "Person",
    name: "Carlos Eden Lingan Borja",
    alternateName: "Charlie Lingan",
    email: "info@charlielingan.com",
    url: "https://charlielingan.com",
    sameAs: ["https://charlielingan.com"],
    jobTitle: "Fundador, Propietario Legal y Director Editorial",
    description:
      "Emprendedor digital y creador de marcas consolidadas como You Minox, Venzzio y Proflimsa; propietario y director editorial de QueCabezalUso.com.",
  },
};

const BUSINESS_BRANDS = [
  {
    badge: "E-Commerce & Catálogo",
    name: "You Minox",
    summary:
      "Marca digital orientada a soluciones especializadas de consumo y comercio electrónico estructurado sobre fichas claras y confianza verificable.",
  },
  {
    badge: "Desarrollo de Marca",
    name: "Venzzio",
    summary:
      "Proyecto empresarial enfocado en selección rigurosa de producto, posicionamiento diferenciado y estándares constantes de calidad.",
  },
  {
    badge: "Operación Profesional",
    name: "Proflimsa",
    summary:
      "Referencia de trayectoria en gestión comercial y soluciones técnicas diseñadas para responder a exigencias reales de higiene y mantenimiento.",
  },
];

export default function OwnerProfilePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
      />

      {/* Clinical Stage Hero Banner — Layout Variant 3 (Centered Header + 3 Glass Identity Pills) */}
      <section className="clinical-stage border-b border-white/10 py-14 sm:py-20">
        <div className="dental-grid" aria-hidden="true" />
        <div className="wrap relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <nav
              aria-label="Migas de pan"
              className="font-mono text-xs text-slate-400"
            >
              <Link href="/" className="hover:text-[#7dd3fc] transition-colors">
                Inicio
              </Link>
              <span className="mx-2 text-slate-600">/</span>
              <span className="text-[#7dd3fc]">Carlos Eden Lingan Borja</span>
            </nav>

            <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#00b4d8]/35 bg-[#00b4d8]/15 px-4 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#caf0f8]">
              Identidad Editorial Verificada · {SITE_DOMAIN}
            </p>

            <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              CARLOS EDEN LINGAN BORJA
            </h1>
            <p className="mt-2 font-serif text-2xl italic text-[#7dd3fc] sm:text-3xl">
              Charlie Lingan — Fundador y Responsable Legal de {SITE_NAME}
            </p>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Declaración oficial de propiedad, dirección editorial y estándares de transparencia de{" "}
              <strong className="text-white">{SITE_DOMAIN}</strong> conforme a las directrices de
              Google E-E-A-T, Google AdSense y el Acuerdo Operativo de Amazon Afiliados.
            </p>
          </div>

          <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-3">
            <div className="clinical-glass p-5 text-left">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#7dd3fc]">
                Titular Legal
              </p>
              <p className="mt-1.5 font-display text-base font-bold text-white">
                {LEGAL_OWNER.name}
              </p>
              <p className="mt-0.5 text-xs text-slate-300">Conocido como Charlie Lingan</p>
            </div>

            <div className="clinical-glass p-5 text-left">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#7dd3fc]">
                Especialidad del Portal
              </p>
              <p className="mt-1.5 font-display text-base font-bold text-white">
                Recambios y Cuidado Dental
              </p>
              <p className="mt-0.5 text-xs text-slate-300">
                Oral-B, Sonicare, Xiaomi, Oclean y Waterpik
              </p>
            </div>

            <div className="clinical-glass p-5 text-left">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#7dd3fc]">
                Contacto Verificado
              </p>
              <p className="mt-1.5 font-mono text-sm font-bold text-[#caf0f8]">
                <a
                  href="mailto:info@charlielingan.com"
                  className="underline decoration-[#00b4d8]/60 underline-offset-4 hover:text-white"
                >
                  info@charlielingan.com
                </a>
              </p>
              <p className="mt-0.5 text-xs text-slate-300">Sede editorial: {LEGAL_OWNER.address}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Modular Bento Sections — Layout Variant 3 */}
      <div className="wrap py-12 sm:py-16 space-y-8">
        {/* Band 1: Full-Width Niche Purpose Card */}
        <section className="dental-card p-6 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="inline-block rounded-full bg-[#caf0f8] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#005b8f]">
                Propósito del Proyecto
              </span>
              <h2 className="font-display text-2xl font-extrabold text-[#0b2239] sm:text-3xl">
                Por qué nace {SITE_DOMAIN} para descifrar cabezales, cepillos eléctricos e irrigadores
              </h2>
              <p className="text-sm leading-relaxed text-[#476078] sm:text-base">
                Quien usa un cepillo eléctrico o un irrigador dental se enfrenta cada trimestre al
                mismo laberinto de referencias: acoples rotatorios Oral-B frente a ejes magnéticos iO,
                cabezales Click-On de Philips Sonicare con chip BrushSync, compatibilidades cruzadas
                de Xiaomi u Oclean y códigos de boquillas Waterpik difíciles de distinguir.{" "}
                <strong className="text-[#0b2239]">{SITE_DOMAIN}</strong> fue concebido para eliminar
                el error al comprar recambios y evitar gastar dinero en piezas que no encajan.
              </p>
              <p className="text-sm leading-relaxed text-[#476078] sm:text-base">
                A través de tablas verificadas por código de fabricante, nuestro{" "}
                <Link
                  href="/compatibilidad/"
                  className="font-semibold text-[#0077b6] underline decoration-[#00b4d8]/60 underline-offset-2 hover:text-[#0b2239]"
                >
                  buscador interactivo de compatibilidad de cabezales
                </Link>{" "}
                y la{" "}
                <Link
                  href="/calculadora-recambios/"
                  className="font-semibold text-[#0077b6] underline decoration-[#00b4d8]/60 underline-offset-2 hover:text-[#0b2239]"
                >
                  calculadora de gasto anual en recambios dentales
                </Link>
                , ofrecemos datos concretos, comparativas honestas y recomendaciones prácticas para
                elegir mejor en Amazon ahorrando tiempo y presupuesto a largo plazo.
              </p>
            </div>

            <div className="lg:col-span-4 space-y-3">
              <div className="rounded-2xl border border-[#d6e4ee] bg-[#f4f9fc] p-4">
                <p className="font-mono text-xs font-bold text-[#0077b6]">
                  Verificación por Código Type / HX
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#476078]">
                  Comprobamos encaje mecánico real, cargadores 3757 vs 3768 y voltajes 110V/220V
                  antes de publicar cada ficha.
                </p>
              </div>
              <div className="rounded-2xl border border-[#d6e4ee] bg-[#f4f9fc] p-4">
                <p className="font-mono text-xs font-bold text-[#10b981]">
                  Coste Real a 3 Años
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#476078]">
                  Evaluamos el precio acumulado de renovar cabezales cada 90 días, no solo la oferta
                  inicial del cepillo.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Band 2: Two-Column Grid — Legal Ownership & Official Website Link */}
        <div className="grid gap-8 lg:grid-cols-12">
          <article className="dental-card p-6 sm:p-8 lg:col-span-7 space-y-4">
            <span className="inline-block rounded-full bg-[#caf0f8] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#005b8f]">
              Identidad y Cumplimiento E-E-A-T
            </span>
            <h2 className="font-display text-2xl font-extrabold text-[#0b2239]">
              Titularidad legal y dirección editorial de {SITE_DOMAIN} bajo normas E-E-A-T
            </h2>
            <p className="text-sm leading-relaxed text-[#476078] sm:text-base">
              Declaramos de forma abierta que <strong className="text-[#0b2239]">{SITE_DOMAIN}</strong>{" "}
              es propiedad de{" "}
              <strong className="text-[#0b2239]">
                CARLOS EDEN LINGAN BORJA, más conocido como Charlie Lingan
              </strong>
              , fundador, titular legal y director editorial responsable de la línea técnica, las
              herramientas de cálculo y los contenidos de este proyecto.
            </p>
            <p className="text-sm leading-relaxed text-[#476078] sm:text-base">
              Esta página existe para ofrecer plena trazabilidad humana a los lectores y cumplir con
              los requisitos de transparencia de <strong className="text-[#0b2239]">Google AdSense</strong>,
              el <strong className="text-[#0b2239]">Acuerdo Operativo de Amazon Afiliados</strong>{" "}
              (Amazon Associates Operating Agreement) y las directrices{" "}
              <strong className="text-[#0b2239]">E-E-A-T</strong> de Google. Ningún fabricante de
              cepillos o recambios interviene en nuestras conclusiones técnicas.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-2 text-xs">
              <Link
                href="/sobre-nosotros/"
                className="rounded-full border border-[#d6e4ee] bg-[#f4f9fc] px-3.5 py-1.5 font-semibold text-[#0b2239] hover:border-[#00b4d8] hover:text-[#0077b6] transition-colors"
              >
                Metodología de Análisis →
              </Link>
              <Link
                href="/aviso-de-afiliados/"
                className="rounded-full border border-[#d6e4ee] bg-[#f4f9fc] px-3.5 py-1.5 font-semibold text-[#0b2239] hover:border-[#00b4d8] hover:text-[#0077b6] transition-colors"
              >
                Aviso de Afiliados →
              </Link>
              <Link
                href="/aviso-legal/"
                className="rounded-full border border-[#d6e4ee] bg-[#f4f9fc] px-3.5 py-1.5 font-semibold text-[#0b2239] hover:border-[#00b4d8] hover:text-[#0077b6] transition-colors"
              >
                Aviso Legal →
              </Link>
            </div>
          </article>

          {/* Single External Dofollow Link Card */}
          <article className="dental-card flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 bg-gradient-to-br from-white to-[#f4f9fc]">
            <div className="space-y-4">
              <span className="inline-block rounded-full bg-[#10b981]/15 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#047857]">
                Perfil Oficial del Autor
              </span>
              <h2 className="font-display text-2xl font-extrabold text-[#0b2239]">
                Dónde ampliar el perfil profesional del creador de {SITE_DOMAIN}
              </h2>
              <p className="text-sm leading-relaxed text-[#476078] sm:text-base">
                Quienes desean profundizar en la trayectoria empresarial de Carlos Eden Lingan Borja,
                explorar sus demás proyectos de comercio electrónico y consultar sus publicaciones
                fuera del ámbito de los recambios dentales de {SITE_DOMAIN} pueden{" "}
                <a
                  href="https://charlielingan.com"
                  className="font-bold text-[#0077b6] underline decoration-[#00b4d8] underline-offset-4 hover:text-[#0b2239]"
                >
                  conocer más sobre Charlie Lingan
                </a>{" "}
                en su sitio web personal oficial.
              </p>
            </div>

            <div className="mt-6 rounded-xl border border-[#d6e4ee] bg-white p-4 text-xs text-[#476078]">
              <p className="font-mono font-bold uppercase tracking-wider text-[#0077b6]">
                Identidad Consistente
              </p>
              <p className="mt-1">
                Un único titular verificable y un mismo criterio editorial independiente en toda la
                red de guías técnicas especializadas.
              </p>
            </div>
          </article>
        </div>

        {/* Band 3: Horizontal Business Trajectory Showcase (You Minox, Venzzio, Proflimsa — ZERO links) */}
        <section className="dental-card p-6 sm:p-10">
          <div className="max-w-3xl">
            <span className="inline-block rounded-full bg-[#caf0f8] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#005b8f]">
              Credencial Empresarial
            </span>
            <h2 className="mt-3 font-display text-2xl font-extrabold text-[#0b2239] sm:text-3xl">
              Construcción de marcas y trayectoria empresarial que respalda a {SITE_DOMAIN}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#476078] sm:text-base">
              Detrás de la precisión técnica que aplicamos al evaluar recambios dentales e
              irrigadores existe una sólida trayectoria como emprendedor digital y constructor de
              marcas consolidadas. Charlie Lingan ha impulsado y desarrollado iniciativas
              empresariales reales como <strong className="text-[#0b2239]">You Minox</strong>,{" "}
              <strong className="text-[#0b2239]">Venzzio</strong> y{" "}
              <strong className="text-[#0b2239]">Proflimsa</strong>, aportando criterio comercial y
              control de especificaciones a cada comparativa publicada aquí.
            </p>
          </div>

          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {BUSINESS_BRANDS.map((brand) => (
              <div
                key={brand.name}
                className="rounded-2xl border border-[#d6e4ee] bg-[#f4f9fc] p-5"
              >
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0077b6]">
                  {brand.badge}
                </p>
                <h3 className="mt-2 font-display text-xl font-extrabold text-[#0b2239]">
                  {brand.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#476078]">{brand.summary}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Band 4: Dark Clinical Direct Contact Band */}
        <section className="rounded-3xl border border-[#0f2740] bg-[#081828] p-7 text-slate-200 sm:p-10">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8 space-y-3">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#7dd3fc]">
                Contacto Oficial Directo
              </p>
              <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                Buzón directo para consultas técnicas y editoriales de {SITE_DOMAIN}
              </h2>
              <p className="text-sm leading-relaxed text-slate-300">
                ¿Has detectado un cambio de referencia en un cabezal Oral-B, Sonicare o boquilla
                Waterpik? ¿Deseas enviar sugerencias, solicitar una corrección editorial o proponer
                una consulta comercial relacionada con {SITE_DOMAIN}? Escribe directamente al correo
                oficial del titular y revisaremos tu mensaje personalmente.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <div className="inline-block w-full rounded-2xl border border-[#00b4d8]/35 bg-white/5 p-5 text-left">
                <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Correo electrónico oficial
                </p>
                <a
                  href="mailto:info@charlielingan.com"
                  className="mt-1.5 block font-mono text-base font-bold text-[#7dd3fc] underline decoration-[#00b4d8] underline-offset-4 hover:text-white transition-colors"
                >
                  info@charlielingan.com
                </a>
                <p className="mt-2 text-xs text-slate-400">
                  Atendido por {LEGAL_OWNER.name} ({LEGAL_OWNER.address})
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
