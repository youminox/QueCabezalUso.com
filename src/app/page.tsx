import type { Metadata } from "next";
import Link from "next/link";
import DentalHero from "@/components/DentalHero";
import HeadCompatibilityFinder from "@/components/HeadCompatibilityFinder";
import AnnualReplacementCalculator from "@/components/AnnualReplacementCalculator";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import {
  getFeaturedInformationalArticles,
  getFeaturedTransactionalArticlesWithImages,
  getPublishedArticleIndex,
} from "@/lib/articles";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `${SITE_DOMAIN} — Buscador de Cabezales Compatibles, Cepillos Eléctricos e Irrigadores`,
  description:
    "Descubre qué cabezal, boquilla o cargador sirve para tu cepillo eléctrico Oral-B, Philips Sonicare, Xiaomi, Oclean o irrigador Waterpik. Calculadora anual y comparativas en Amazon.",
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  robots: { index: true, follow: true },
};

const TICKER_ROW_1 = [
  "Oral-B Vitality / Pro 1–3 / Smart / Genius → Cabezales Estándar EB50 · EB60 · EB20 · EB18",
  "Oral-B iO Series 2 a 10 → Cabezales Magnéticos Exclusivos iO (NO encajan los estándar)",
  "Cargador Oral-B iO 2–6 → Base Clásica Braun 3757 · Oral-B iO 7–10 → Disco Magnético 3768",
  "Philips Sonicare Click-On (2100–9900) → Universales C1 · C2 · C3 · W2 · G3 · A3 (BrushSync)",
  "Philips One HY1100 / HY1200 → Recambios Exclusivos BH1022 (incompatibles con Click-On)",
  "Waterpik WP-660 / WP-100 / WP-560 → Boquillas JT-100E · OD-100E · PS-100E · PP-100E",
];

const TICKER_ROW_2 = [
  "Oral-B CrossAction CleanMaximiser · Sensi UltraThin · iO Ultimate Clean · iO Gentle Care",
  "Philips Sonicare ProtectiveClean 4300 · DiamondClean 9000 · 9900 Prestige · HX6100",
  "Waterpik Aquarius WP-660 · Oral-B OxyJet MD20 · AquaCare 6 · Panasonic EW1211 / EW1511",
  "Xiaomi T300 / T500 (MBS302) · T700 (MBS304) · Oclean X Pro Elite · Bitvae D2 / C2",
  "TePe Interdental ISO 16409 · Interprox Plus · MasterMedi Acero · Limpiadores Ultrasónicos 45 kHz",
];

const COMMON_MISTAKES = [
  {
    problem: "Comprar cabezales CrossAction (EB50) para un cepillo Oral-B iO",
    wrong: "Cabezales estándar de pivote (EB50/EB60)",
    right: "Cabezales exclusivos Oral-B iO (Ultimate Clean / Gentle Care)",
    why: "El mango iO usa un eje magnético lineal hexagonal más ancho: los cabezales tradicionales simplemente no entran.",
  },
  {
    problem: "Pedir el disco magnético 3768 para un Oral-B iO 3, iO 4, iO 5 o iO 6",
    wrong: "Base plana magnética Tipo 3768",
    right: "Base inductiva clásica Braun Tipo 3757",
    why: "Solo las gamas altas iO 7, 8, 9 y 10 tienen base plana magnética 3768; los iO 2–6 conservan el hueco del 3757.",
  },
  {
    problem: "Enchufar un cargador Braun 3757 europeo (220V) en EE. UU. o México (110V)",
    wrong: "Adaptador de clavija sin transformador (o base 110V en 220V)",
    right: "Cargador USB 5V de viaje o base multivoltaje 100-240V",
    why: "Las bases Braun 3757 de enchufe directo suelen ser monovoltaje: conectar una 110V en Europa quema la bobina al instante.",
  },
  {
    problem: "Forzar el cabezal Philips Sonicare porque queda 1 mm de separación",
    wrong: "Empujar con fuerza o devolver el cabezal pensando que está defectuoso",
    right: "Dejar intacta la holgura funcional de 1–1,5 mm",
    why: "Ese espacio libre permite que el vástago sónico vibre a 62.000 movimientos/minuto sin rozar contra el cuerpo del mango.",
  },
  {
    problem: "Usar pasta blanqueadora con carbón activado en cepillo eléctrico",
    wrong: "Dentífricos abrasivos de RDA > 100 con oscilación rápida",
    right: "Pasta de bajo RDA (< 70) + cabezal suave o pulidor 3D/W2",
    why: "El motor eléctrico multiplica el número de pasadas por segundo; una pasta muy abrasiva acelera el desgaste del esmalte.",
  },
];

const HOME_FAQS = [
  {
    q: "¿Cómo sé exactamente qué cabezal sirve para mi cepillo eléctrico Oral-B?",
    a: "Mira la parte inferior del mango para localizar el código 'Type' de 4 dígitos o identifica la gama: si es Vitality, Pro (1/2/3), Smart, Genius o Kids usa cabezales estándar (CrossAction EB50, Sensi UltraThin EB60, Precision Clean EB20, 3D White EB18). Si es Oral-B iO (del 2 al 10) solo acepta cabezales Oral-B iO. Si es Pulsonic requiere recambios sónicos SR32.",
  },
  {
    q: "¿Todos los cabezales Philips Sonicare sirven para cualquier mango Sonicare?",
    a: "Casi todos los modelos actuales (Series 2100, 3100, ProtectiveClean 4100/4300/5100/6100, DiamondClean 9000, 9900 Prestige y For Kids) comparten el sistema universal Click-On. Las únicas excepciones son el compacto Philips One (HY1100/HY1200, que usa BH1022) y los antiguos Essence e-Series de rosca atornillable.",
  },
  {
    q: "¿Cada cuántos meses hay que cambiar el cabezal del cepillo eléctrico y las boquillas del irrigador?",
    a: "Los odontólogos y fabricantes recomiendan renovar el cabezal del cepillo cada 3 meses (o antes si las cerdas CleanMaximiser viran a amarillo, se abren hacia fuera o tras pasar una infección respiratoria). En irrigadores bucales, las boquillas clásicas se cambian cada 6 meses y las que llevan cerdas (ortodónticas OD-100E y Plaque Seeker PS-100E) cada 3 meses.",
  },
  {
    q: "¿Cómo funcionan los enlaces a Amazon.es y Amazon.com en QueCabezalUso.com?",
    a: "Detectamos automáticamente tu zona para llevarte a la tienda adecuada: España y Europa abren Amazon.es (tag charlielingan-21) y Estados Unidos/Latinoamérica abren Amazon.com (tag charlielingan-20). Además puedes alternar entre ambas tiendas con un clic junto a cada botón.",
  },
];

export default function HomePage() {
  const published = getPublishedArticleIndex();
  // STRICT RULE: ONLY currently published transactional articles with verified local <100 KB .webp photos
  const photoComparisons = getFeaturedTransactionalArticlesWithImages(20);
  const featuredInfo = getFeaturedInformationalArticles(6);

  const clusterCounts = new Map<string, number>();
  for (const a of published) {
    clusterCounts.set(a.cluster, (clusterCounts.get(a.cluster) || 0) + 1);
  }

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_DOMAIN,
    url: `${SITE_URL}/`,
    inLanguage: "es",
    description:
      "Guía especializada en español sobre compatibilidad de cabezales, cepillos de dientes eléctricos, irrigadores bucales, cargadores y calculadora del gasto anual en recambios.",
  };

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    email: LEGAL_OWNER.email,
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />

      {/* 1. HERO INTERACTIVO */}
      <DentalHero publishedCount={published.length} />

      {/* 2. DOBLE CINTA MARQUEE 60FPS (estilo prunex1.com) */}
      <div className="border-y border-[#d6e4ee] bg-white py-3.5">
        <div className="marquee font-mono text-xs font-semibold text-[#0b2239]">
          <div className="marquee-track">
            {TICKER_ROW_1.map((t) => (
              <span key={t} className="whitespace-nowrap">
                {t} <span className="ml-6 text-[#00b4d8]">◆</span>
              </span>
            ))}
          </div>
          <div className="marquee-track" aria-hidden="true">
            {TICKER_ROW_1.map((t) => (
              <span key={`dup-${t}`} className="whitespace-nowrap">
                {t} <span className="ml-6 text-[#00b4d8]">◆</span>
              </span>
            ))}
          </div>
        </div>
        <div className="marquee reverse mt-2 font-mono text-[11px] text-[#476078]">
          <div className="marquee-track">
            {TICKER_ROW_2.map((t) => (
              <span key={t} className="whitespace-nowrap">
                {t} <span className="ml-6 text-[#10b981]">•</span>
              </span>
            ))}
          </div>
          <div className="marquee-track" aria-hidden="true">
            {TICKER_ROW_2.map((t) => (
              <span key={`dup2-${t}`} className="whitespace-nowrap">
                {t} <span className="ml-6 text-[#10b981]">•</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 3. HERRAMIENTA 1: BUSCADOR INTERACTIVO DE COMPATIBILIDAD */}
      <HeadCompatibilityFinder />

      {/* 4. SECCIÓN OBLIGATORIA DE ARTÍCULOS TRANSACCIONALES CON FOTOGRAFÍAS REALES (.webp < 100 KB) */}
      {photoComparisons.length > 0 && (
        <section id="comparativas-destacadas" className="reveal scroll-mt-24 py-12">
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="inline-flex rounded-full bg-orange-100 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-orange-900">
                  🏆 Rankings, Modelos Estrella y Comparativas Verificadas
                </span>
                <h2 className="mt-2.5 font-display text-2xl font-extrabold text-[#0b2239] sm:text-4xl">
                  Guías de Compra y Análisis Destacados en Amazon
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-[#476078]">
                  Selección visual de nuestras {photoComparisons.length} comparativas pilares de
                  cabezales, cepillos eléctricos, irrigadores bucales, cargadores y accesorios con
                  modelos reales de Amazon.es y Amazon.com.
                </p>
              </div>
              <Link
                href="/guias/"
                className="rounded-xl border border-[#bcd4e6] bg-white px-4 py-2.5 font-display text-xs font-bold text-[#0b2239] hover:border-[#0077b6]"
              >
                Ver todas las guías ({published.length}) →
              </Link>
            </div>

            <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {photoComparisons.map((art) => (
                <article key={art.slug} className="dental-card flex flex-col overflow-hidden">
                  <Link href={`/${art.slug}/`} className="block overflow-hidden bg-[#081828]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={art.image!}
                      alt={art.imageAlt || art.title}
                      width={art.imageWidth || 840}
                      height={art.imageHeight || 560}
                      loading="lazy"
                      className="aspect-[3/2] w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-md bg-orange-100 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-orange-900">
                        {art.transactionalSubtype
                          ? SUBTYPE_LABELS[art.transactionalSubtype]
                          : "Comparativa"}
                      </span>
                      <span className="font-mono text-[10px] text-slate-400">{art.readTime}</span>
                    </div>
                    <h3 className="mt-2.5 font-display text-base font-extrabold leading-snug text-[#0b2239]">
                      <Link href={`/${art.slug}/`} className="hover:text-[#0077b6]">
                        {art.title}
                      </Link>
                    </h3>
                    <p className="mt-1.5 flex-1 text-xs leading-relaxed text-[#476078] line-clamp-3">
                      {art.metaDescription}
                    </p>
                    <Link
                      href={`/${art.slug}/`}
                      className="mt-3 inline-flex items-center font-display text-xs font-bold text-[#0077b6] hover:underline"
                    >
                      Ver análisis y tabla →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. HERRAMIENTA 2: CALCULADORA DEL GASTO ANUAL EN RECAMBIOS */}
      <AnnualReplacementCalculator />

      {/* 6. ERRORES FRECUENTES DE COMPATIBILIDAD */}
      <section className="reveal py-12">
        <div className="wrap">
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#ea580c]">
              Diagnóstico Preventivo
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-[#0b2239] sm:text-4xl">
              5 Errores de Compatibilidad que Hacen Tirar el Dinero al Comprar Recambios
            </h2>
          </div>

          <div className="mt-6 overflow-x-auto rounded-2xl border border-[#d6e4ee] bg-white shadow-sm">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="bg-[#081828] font-mono text-xs uppercase tracking-wider text-[#caf0f8]">
                <tr>
                  <th className="px-4 py-3.5">Error habitual</th>
                  <th className="px-4 py-3.5">Lo que NO funciona</th>
                  <th className="px-4 py-3.5">Solución compatible</th>
                  <th className="px-4 py-3.5">Motivo técnico</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {COMMON_MISTAKES.map((m, idx) => (
                  <tr key={m.problem} className={idx % 2 === 1 ? "bg-[#f4f9fc]/70" : "bg-white"}>
                    <td className="px-4 py-3.5 font-semibold text-[#0b2239]">{m.problem}</td>
                    <td className="px-4 py-3.5 text-orange-800">{m.wrong}</td>
                    <td className="px-4 py-3.5 font-semibold text-emerald-800">{m.right}</td>
                    <td className="px-4 py-3.5 text-xs leading-relaxed text-slate-600">{m.why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 7. EXPLORADOR DE LOS 6 CLUSTERS / SILOS */}
      <section className="reveal py-12">
        <div className="wrap">
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0077b6]">
              Arquitectura Temática Especializada
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-[#0b2239] sm:text-4xl">
              Explora Nuestras 6 Categorías de Higiene Dental
            </h2>
          </div>

          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CLUSTERS.map((c) => {
              const count = clusterCounts.get(c.id) || 0;
              return (
                <Link
                  key={c.id}
                  href={`/${c.id}/`}
                  className="dental-card flex flex-col justify-between p-6"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl">{c.icon}</span>
                      <span className="rounded-full bg-sky-100 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#005b8f]">
                        {count} guías activas
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-extrabold text-[#0b2239]">
                      {c.shortName}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] text-[#0077b6]">{c.badge}</p>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#476078]">{c.description}</p>
                  </div>
                  <span className="mt-4 inline-flex font-display text-xs font-bold text-[#0b2239]">
                    Explorar categoría →
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. PRODUCTO RECOMENDADO + GUÍAS INFORMATIVAS BASE */}
      <section className="reveal py-10">
        <div className="wrap space-y-8">
          <AmazonProductCard product={FEATURED_AMAZON_CATALOG["cabezales-oral-b"]} />

          {featuredInfo.length > 0 && (
            <div>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#10b981]">
                    Mantenimiento, Limpieza y Técnica
                  </span>
                  <h2 className="mt-1.5 font-display text-2xl font-extrabold text-[#0b2239] sm:text-3xl">
                    Guías Técnicas Imprescindibles
                  </h2>
                </div>
                <Link
                  href="/guias/"
                  className="font-display text-xs font-bold text-[#0077b6] hover:underline"
                >
                  Ver archivo completo →
                </Link>
              </div>
              <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {featuredInfo.map((art) => (
                  <article key={art.slug} className="dental-card flex flex-col p-5">
                    <div className="flex items-center justify-between font-mono text-[10px]">
                      <span className="rounded bg-sky-100 px-2 py-0.5 font-bold uppercase text-sky-900">
                        Guía Técnica
                      </span>
                      <span className="text-slate-400">{art.readTime}</span>
                    </div>
                    <h3 className="mt-2.5 font-display text-base font-extrabold leading-snug text-[#0b2239]">
                      <Link href={`/${art.slug}/`} className="hover:text-[#0077b6]">
                        {art.title}
                      </Link>
                    </h3>
                    <p className="mt-2 flex-1 text-xs leading-relaxed text-[#476078] line-clamp-3">
                      {art.metaDescription}
                    </p>
                    <Link
                      href={`/${art.slug}/`}
                      className="mt-3 font-display text-xs font-bold text-[#0077b6] hover:underline"
                    >
                      Leer guía completa →
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 9. FAQS HOME */}
      <section className="reveal py-12">
        <div className="wrap max-w-4xl">
          <h2 className="font-display text-2xl font-extrabold text-[#0b2239] sm:text-3xl">
            Preguntas Frecuentes sobre Cabezales y Cepillos Eléctricos
          </h2>
          <div className="mt-5 space-y-3">
            {HOME_FAQS.map((f) => (
              <details
                key={f.q}
                className="group rounded-2xl border border-[#d6e4ee] bg-white p-5 open:border-[#0077b6]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-bold text-[#0b2239]">
                  <span>{f.q}</span>
                  <span className="font-mono text-lg text-[#0077b6] transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
