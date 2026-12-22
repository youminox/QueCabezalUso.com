import Link from "next/link";
import AmazonButton from "@/components/AmazonButton";
import AmazonProductCard from "@/components/AmazonProductCard";
import ReadingProgress from "@/components/ReadingProgress";
import { FEATURED_AMAZON_CATALOG, type AmazonProductRecommendation } from "@/lib/amazon";
import { getClusterById, LEGAL_OWNER } from "@/lib/site";
import {
  slugifyHeading,
  SUBTYPE_LABELS,
  type ArticleCardDTO,
  type ArticleData,
  type ArticleTable,
} from "@/lib/types";

function DataTable({ table }: { table: ArticleTable }) {
  return (
    <div className="my-6 overflow-x-auto rounded-2xl border border-[#d6e4ee] bg-white shadow-sm">
      <table className="w-full border-collapse text-left text-sm">
        {table.caption && (
          <caption className="border-b border-slate-100 bg-[#f4f9fc] px-4 py-2.5 text-left font-mono text-xs font-semibold text-slate-600">
            {table.caption}
          </caption>
        )}
        <thead className="bg-[#081828] text-xs uppercase tracking-wider text-[#caf0f8]">
          <tr>
            {table.headers.map((h) => (
              <th key={h} className="whitespace-nowrap px-4 py-3 font-mono font-bold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {table.rows.map((row, ri) => (
            <tr key={ri} className={ri % 2 === 1 ? "bg-[#f4f9fc]/75" : "bg-white"}>
              {row.map((cell, ci) => (
                <td
                  key={ci}
                  className={`px-4 py-3 text-slate-700 ${
                    ci === 0 ? "font-semibold text-[#0b2239]" : ""
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ArticleLayout({
  article,
  related,
}: {
  article: ArticleData;
  related: ArticleCardDTO[];
}) {
  const cluster = getClusterById(article.cluster);
  const hasPhoto =
    article.type === "transactional" && article.requiresImage && Boolean(article.image);
  const fallbackAmazon =
    FEATURED_AMAZON_CATALOG[article.cluster] || FEATURED_AMAZON_CATALOG["cabezales-oral-b"];

  const inlineAmazonCard: AmazonProductRecommendation = article.recommendedProduct
    ? {
        id: `${article.slug}-rec`,
        badge: article.recommendedProduct.badge || "🦷 Recomendado para esta guía",
        title: article.recommendedProduct.title,
        subtitle: article.recommendedProduct.subtitle,
        features: article.recommendedProduct.features || [],
        queryES: article.recommendedProduct.queryES,
        queryUS: article.recommendedProduct.queryUS,
        asinES: article.recommendedProduct.asinES,
        asinUS: article.recommendedProduct.asinUS,
        ctaLabel: article.recommendedProduct.ctaLabel || "Ver precio en Amazon",
      }
    : fallbackAmazon;

  const tocItems: Array<{ id: string; label: string }> = [];
  if (article.type === "transactional" && article.comparisonTable) {
    tocItems.push({ id: "tabla-comparativa", label: "Tabla comparativa rápida" });
  }
  if (article.type === "transactional" && article.products && article.products.length > 0) {
    tocItems.push({
      id: "modelos-analizados",
      label:
        article.transactionalSubtype === "single-product"
          ? "Análisis del modelo y alternativas"
          : article.transactionalSubtype === "vs-comparison"
          ? "Modelos enfrentados cara a cara"
          : "Análisis de los modelos recomendados",
    });
  }
  for (const s of article.sections || []) {
    if ((s.level || 2) === 2) {
      tocItems.push({ id: s.id || slugifyHeading(s.heading), label: s.heading });
    }
  }
  if (article.buyersGuide?.heading) {
    tocItems.push({ id: "guia-de-compra", label: article.buyersGuide.heading });
  }
  if (article.faqs?.length) {
    tocItems.push({ id: "preguntas-frecuentes", label: "Preguntas frecuentes" });
  }

  return (
    <div className="pb-16">
      <ReadingProgress />

      {/* Dual Variant Header: Plantilla A (con foto <100 KB) vs Plantilla B (tipográfica limpia CSS) */}
      <header className="clinical-stage py-10 sm:py-14">
        <div className="dental-grid" aria-hidden="true" />
        <div className="wrap relative z-10">
          <nav
            className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400"
            aria-label="Migas de pan"
          >
            <Link href="/" className="hover:text-white">
              Inicio
            </Link>
            <span>/</span>
            {cluster && (
              <>
                <Link href={`/${cluster.id}/`} className="hover:text-white">
                  {cluster.shortName}
                </Link>
                <span>/</span>
              </>
            )}
            <span className="truncate text-[#caf0f8]">{article.title}</span>
          </nav>

          <div
            className={`mt-6 grid gap-8 ${
              hasPhoto ? "lg:grid-cols-12 lg:items-center" : "max-w-4xl"
            }`}
          >
            <div className={hasPhoto ? "lg:col-span-7" : ""}>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-[#00b4d8]/50 bg-[#00b4d8]/15 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#caf0f8]">
                  {article.type === "transactional" && article.transactionalSubtype
                    ? SUBTYPE_LABELS[article.transactionalSubtype]
                    : "Guía Técnica Dental"}
                </span>
                {cluster && (
                  <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] text-slate-200">
                    {cluster.icon} {cluster.shortName}
                  </span>
                )}
                <span className="font-mono text-xs text-slate-400">{article.readTime}</span>
              </div>

              <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight text-white sm:text-5xl">
                {article.title}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                {article.metaDescription}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-white/10 pt-4 font-mono text-xs text-slate-400">
                <span>Por Equipo Editorial de QueCabezalUso</span>
                <span>·</span>
                <time dateTime={article.publishedAt}>
                  Actualizado: {article.updatedAt || article.publishedAt}
                </time>
                <span>·</span>
                <span>{article.wordCount} palabras</span>
              </div>

              {article.dentalBadge && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {article.dentalBadge.mountSystem && (
                    <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-1 font-mono text-[11px] text-[#caf0f8]">
                      Anclaje: {article.dentalBadge.mountSystem}
                    </span>
                  )}
                  {article.dentalBadge.compatibleHandles && (
                    <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-1 font-mono text-[11px] text-white">
                      Mangos: {article.dentalBadge.compatibleHandles}
                    </span>
                  )}
                  {article.dentalBadge.chargerCode && (
                    <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-1 font-mono text-[11px] text-emerald-200">
                      Cargador: {article.dentalBadge.chargerCode}
                    </span>
                  )}
                  {article.dentalBadge.bristleType && (
                    <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-1 font-mono text-[11px] text-slate-200">
                      Cerdas: {article.dentalBadge.bristleType}
                    </span>
                  )}
                </div>
              )}
            </div>

            {hasPhoto && article.image && (
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-white/15 bg-slate-900 shadow-2xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={article.image}
                    alt={article.imageAlt || article.title}
                    width={article.imageWidth || 840}
                    height={article.imageHeight || 560}
                    className="aspect-[3/2] w-full object-cover"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content + Sticky Sidebar */}
      <div className="wrap mt-8 grid gap-10 lg:grid-cols-12">
        <article className="space-y-8 lg:col-span-8">
          {/* Visible Affiliate Transparency Banner */}
          <div className="rounded-xl border border-[#00b4d8]/35 bg-sky-50/70 px-4 py-3 text-xs leading-relaxed text-slate-700">
            <strong>Transparencia de afiliado:</strong> Esta guía incluye enlaces hacia Amazon.es
            (España/Europa) y Amazon.com (EE. UU./Latinoamérica). Si adquieres un producto tras hacer
            clic, podemos recibir una pequeña comisión sin coste extra para ti.{" "}
            <Link href="/aviso-de-afiliados/" className="font-semibold text-[#005b8f] underline">
              Más información
            </Link>
            .
          </div>

          {/* Direct Answer / Quick Verdict Box */}
          <section className="rounded-2xl border-l-4 border-[#0077b6] bg-white p-6 shadow-sm">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#0077b6]">
              {article.type === "transactional"
                ? "Veredicto Rápido y Puntos Clave"
                : "Respuesta Directa"}
            </p>
            <p className="mt-2.5 text-base font-medium leading-relaxed text-[#0b2239]">
              {article.directAnswer}
            </p>
          </section>

          {/* Mobile TOC */}
          {tocItems.length > 0 && (
            <nav
              className="rounded-2xl border border-[#d6e4ee] bg-white p-5 lg:hidden"
              aria-label="Índice de contenidos"
            >
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
                Índice de contenidos
              </p>
              <ol className="mt-3 space-y-1.5 text-sm">
                {tocItems.map((item, i) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="text-slate-700 hover:text-[#0077b6] hover:underline"
                    >
                      {i + 1}. {item.label}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          {/* Above-the-fold Comparison Table for Transactional Pages */}
          {article.type === "transactional" && article.comparisonTable && (
            <section id="tabla-comparativa" className="scroll-mt-24">
              <h2 className="font-display text-2xl font-extrabold text-[#0b2239]">
                Tabla comparativa rápida de modelos analizados
              </h2>
              <DataTable table={article.comparisonTable} />
            </section>
          )}

          {/* Detailed Amazon Products Analysis for Transactional Pages */}
          {article.type === "transactional" && article.products && article.products.length > 0 && (
            <section id="modelos-analizados" className="scroll-mt-24 space-y-6">
              <h2 className="font-display text-2xl font-extrabold text-[#0b2239] sm:text-3xl">
                {article.transactionalSubtype === "single-product"
                  ? "Ficha detallada del producto protagonista y alternativas"
                  : article.transactionalSubtype === "vs-comparison"
                  ? "Comparativa individual de los modelos enfrentados"
                  : "Análisis detallado de los mejores modelos en Amazon"}
              </h2>

              {article.products.map((prod, idx) => (
                <div
                  key={`${prod.name}-${idx}`}
                  className="dental-card overflow-hidden p-5 sm:p-7"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="inline-flex rounded-full bg-[#081828] px-3 py-1 font-mono text-[11px] font-bold text-[#caf0f8]">
                        #{idx + 1} · {prod.badge || prod.bestFor}
                      </span>
                      <h3 className="mt-2.5 font-display text-xl font-extrabold text-[#0b2239] sm:text-2xl">
                        {prod.name}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-[#005b8f]">
                        Ideal para: {prod.bestFor}
                        {prod.priceRange ? ` · Rango orientativo: ${prod.priceRange}` : ""}
                      </p>
                    </div>
                    <AmazonButton
                      spec={{
                        queryES: prod.queryES,
                        queryUS: prod.queryUS,
                        asinES: prod.asinES,
                        asinUS: prod.asinUS,
                      }}
                      label="Ver oferta en Amazon"
                      size="sm"
                      showRegionToggle={idx === 0}
                    />
                  </div>

                  {prod.compatibility && (
                    <p className="mt-3 rounded-lg bg-[#f4f9fc] px-3 py-2 font-mono text-xs text-slate-700">
                      <strong>Compatibilidad:</strong> {prod.compatibility}
                    </p>
                  )}

                  <p className="mt-4 text-sm leading-relaxed text-slate-700">{prod.analysis}</p>

                  {prod.keySpecs && prod.keySpecs.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {prod.keySpecs.map((spec) => (
                        <span
                          key={spec}
                          className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] text-slate-700"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-xl border border-emerald-200/70 bg-emerald-50/50 p-4">
                      <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-900">
                        Puntos fuertes
                      </p>
                      <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
                        {(prod.pros || []).map((p) => (
                          <li key={p} className="flex gap-2">
                            <span className="font-bold text-emerald-700">+</span>
                            <span>{p}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-xl border border-orange-200/70 bg-orange-50/40 p-4">
                      <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-orange-900">
                        Aspectos a tener en cuenta
                      </p>
                      <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
                        {(prod.cons || []).map((c) => (
                          <li key={c} className="flex gap-2">
                            <span className="font-bold text-orange-700">−</span>
                            <span>{c}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </section>
          )}

          {/* Contextual Amazon Recommendation Card for Informational Guides */}
          {article.type === "informational" && <AmazonProductCard product={inlineAmazonCard} />}

          {/* Main Editorial Sections */}
          {(article.sections || []).map((sec, idx) => {
            const secId = sec.id || slugifyHeading(sec.heading);
            return (
              <section key={`${secId}-${idx}`} id={secId} className="scroll-mt-24 space-y-4">
                {sec.level === 3 ? (
                  <h3 className="font-display text-xl font-extrabold text-[#0b2239]">
                    {sec.heading}
                  </h3>
                ) : (
                  <h2 className="font-display text-2xl font-extrabold text-[#0b2239] sm:text-3xl">
                    {sec.heading}
                  </h2>
                )}
                {(sec.paragraphs || []).map((p, pi) => (
                  <p key={pi} className="text-[15.5px] leading-relaxed text-slate-700">
                    {p}
                  </p>
                ))}
                {sec.bullets && sec.bullets.length > 0 && (
                  <ul className="space-y-2 rounded-2xl border border-[#d6e4ee] bg-white p-5 text-sm text-slate-700">
                    {sec.bullets.map((b, bi) => (
                      <li key={bi} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#0077b6]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {sec.callout && (
                  <div className="rounded-2xl border border-[#00b4d8]/35 bg-sky-50/60 p-5 text-sm text-slate-800">
                    <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#005b8f]">
                      {sec.callout.label}
                    </p>
                    <p className="mt-1.5 leading-relaxed">{sec.callout.text}</p>
                  </div>
                )}
                {sec.table && <DataTable table={sec.table} />}
              </section>
            );
          })}

          {/* Buyer's Guide for Transactional Articles */}
          {article.buyersGuide && (
            <section
              id="guia-de-compra"
              className="scroll-mt-24 rounded-2xl border border-[#d6e4ee] bg-white p-6 sm:p-8"
            >
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#0077b6]">
                Criterios Técnicos de Compra
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-[#0b2239]">
                {article.buyersGuide.heading}
              </h2>
              <div className="mt-4 space-y-3.5 text-[15px] leading-relaxed text-slate-700">
                {(article.buyersGuide.paragraphs || []).map((p, pi) => (
                  <p key={pi}>{p}</p>
                ))}
              </div>
            </section>
          )}

          {/* Bottom Amazon Card for Transactional Articles */}
          {article.type === "transactional" && <AmazonProductCard product={inlineAmazonCard} />}

          {/* FAQs Accordion */}
          {article.faqs && article.faqs.length > 0 && (
            <section id="preguntas-frecuentes" className="scroll-mt-24 space-y-3">
              <h2 className="font-display text-2xl font-extrabold text-[#0b2239]">
                Preguntas frecuentes
              </h2>
              {article.faqs.map((faq, fi) => (
                <details
                  key={fi}
                  className="group rounded-2xl border border-[#d6e4ee] bg-white p-5 open:border-[#0077b6]"
                >
                  <summary className="cursor-pointer list-none font-display text-base font-bold text-[#0b2239] flex items-center justify-between gap-4">
                    <span>{faq.question}</span>
                    <span className="font-mono text-lg text-[#0077b6] transition group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700">{faq.answer}</p>
                </details>
              ))}
            </section>
          )}

          {/* E-E-A-T Editorial Box */}
          <section className="rounded-2xl border border-[#d6e4ee] bg-white p-6 text-xs leading-relaxed text-slate-600">
            <p className="font-display text-sm font-extrabold text-[#0b2239]">
              Metodología y Verificación Técnica — QueCabezalUso.com
            </p>
            <p className="mt-2">
              Contrastamos códigos oficiales de fabricante (Type de Braun Oral-B, referencias HX de
              Philips Sonicare, códigos de boquillas Waterpik y voltajes eléctricos) junto con
              disponibilidad real en Amazon.es y Amazon.com. Contenido editado bajo la titularidad de{" "}
              {LEGAL_OWNER.name} ({LEGAL_OWNER.address}).{" "}
              <Link href="/sobre-nosotros/" className="font-semibold text-[#0077b6] underline">
                Cómo evaluamos los productos
              </Link>
              .
            </p>
          </section>
        </article>

        {/* Sticky Desktop Sidebar */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="sticky top-22 space-y-6">
            {tocItems.length > 0 && (
              <nav
                className="hidden rounded-2xl border border-[#d6e4ee] bg-white p-5 lg:block"
                aria-label="Tabla de contenidos"
              >
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
                  En esta guía
                </p>
                <ol className="mt-3 space-y-2 text-xs">
                  {tocItems.map((item, i) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="block text-slate-700 hover:text-[#0077b6] hover:underline"
                      >
                        {i + 1}. {item.label}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            <div className="rounded-2xl bg-[#081828] p-5 text-white">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#7dd3fc]">
                Herramientas Interactivas
              </p>
              <p className="mt-1.5 font-display text-base font-extrabold">
                ¿No sabes si este cabezal encaja en tu mango?
              </p>
              <p className="mt-1.5 text-xs text-slate-300">
                Verifica compatibilidad exacta por modelo o código Type/HX y calcula tu gasto anual
                en recambios.
              </p>
              <div className="mt-4 flex flex-col gap-2">
                <Link
                  href="/compatibilidad/"
                  className="rounded-xl bg-[#ea580c] px-4 py-2.5 text-center font-display text-xs font-extrabold text-white hover:bg-[#c2410c]"
                >
                  🔍 Abrir Buscador de Compatibilidad
                </Link>
                <Link
                  href="/calculadora-recambios/"
                  className="rounded-xl border border-white/15 bg-white/10 px-4 py-2 text-center font-display text-xs font-bold text-white hover:bg-white/15"
                >
                  🧮 Calcular Gasto Anual
                </Link>
              </div>
            </div>

            {related.length > 0 && (
              <div className="rounded-2xl border border-[#d6e4ee] bg-white p-5">
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
                  Guías Relacionadas Activas
                </p>
                <ul className="mt-3 space-y-3">
                  {related.map((r) => (
                    <li key={r.slug} className="border-b border-slate-100 pb-3 last:border-0 last:pb-0">
                      <Link
                        href={`/${r.slug}/`}
                        className="block font-display text-xs font-bold leading-snug text-[#0b2239] hover:text-[#0077b6]"
                      >
                        {r.title}
                      </Link>
                      <span className="mt-1 inline-block font-mono text-[10px] text-slate-400">
                        {r.type === "transactional" && r.transactionalSubtype
                          ? SUBTYPE_LABELS[r.transactionalSubtype]
                          : "Guía Técnica"}{" "}
                        · {r.readTime}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
