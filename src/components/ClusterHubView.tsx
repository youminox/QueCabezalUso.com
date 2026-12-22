import Link from "next/link";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import type { ClusterConfig } from "@/lib/site";
import { ITEMS_PER_HUB_PAGE } from "@/lib/site";
import { SUBTYPE_LABELS, type ArticleCardDTO } from "@/lib/types";

interface ClusterHubViewProps {
  cluster?: ClusterConfig;
  title: string;
  description: string;
  articles: ArticleCardDTO[];
  currentPage: number;
  basePath: string;
}

export default function ClusterHubView({
  cluster,
  title,
  description,
  articles,
  currentPage,
  basePath,
}: ClusterHubViewProps) {
  const totalPages = Math.max(1, Math.ceil(articles.length / ITEMS_PER_HUB_PAGE));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const slice = articles.slice((safePage - 1) * ITEMS_PER_HUB_PAGE, safePage * ITEMS_PER_HUB_PAGE);
  const featured = cluster
    ? FEATURED_AMAZON_CATALOG[cluster.id]
    : FEATURED_AMAZON_CATALOG["cabezales-oral-b"];

  return (
    <div className="pb-16">
      <section className="clinical-stage py-12 sm:py-16">
        <div className="dental-grid" aria-hidden="true" />
        <div className="wrap relative z-10">
          <nav
            className="flex items-center gap-2 font-mono text-xs text-slate-400"
            aria-label="Migas de pan"
          >
            <Link href="/" className="hover:text-white">
              Inicio
            </Link>
            <span>/</span>
            <span className="text-[#caf0f8]">{cluster ? cluster.shortName : "Guías"}</span>
          </nav>

          <div className="mt-5 max-w-3xl">
            <span className="inline-flex rounded-full border border-[#00b4d8]/45 bg-[#00b4d8]/15 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#caf0f8]">
              {cluster ? `${cluster.icon} ${cluster.badge}` : "Biblioteca de Higiene Dental"}
            </span>
            <h1 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-5xl">
              {title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300">{description}</p>
            {cluster?.heroIntro && (
              <p className="mt-2.5 text-sm leading-relaxed text-slate-400">{cluster.heroIntro}</p>
            )}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs text-[#caf0f8]">
                {articles.length} artículos publicados · Página {safePage} de {totalPages}
              </span>
              <Link
                href="/compatibilidad/"
                className="rounded-xl bg-[#ea580c] px-4 py-2 font-display text-xs font-extrabold text-white hover:bg-[#c2410c]"
              >
                Abrir Buscador de Compatibilidad
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap mt-10 space-y-10">
        {featured && <AmazonProductCard product={featured} />}

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {slice.map((art) => (
            <article key={art.slug} className="dental-card flex flex-col overflow-hidden">
              {art.type === "transactional" && art.requiresImage && art.image ? (
                <Link href={`/${art.slug}/`} className="block overflow-hidden bg-slate-900">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={art.image}
                    alt={art.imageAlt || art.title}
                    width={art.imageWidth || 840}
                    height={art.imageHeight || 560}
                    loading="lazy"
                    className="aspect-[3/2] w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </Link>
              ) : (
                <div className="h-1.5 w-full bg-gradient-to-r from-[#081828] via-[#0077b6] to-[#00b4d8]" />
              )}

              <div className="flex flex-1 flex-col p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${
                      art.type === "transactional"
                        ? "bg-orange-100 text-orange-900"
                        : "bg-sky-100 text-sky-900"
                    }`}
                  >
                    {art.type === "transactional" && art.transactionalSubtype
                      ? SUBTYPE_LABELS[art.transactionalSubtype]
                      : "Guía Técnica"}
                  </span>
                  <span className="font-mono text-[10px] text-slate-400">{art.readTime}</span>
                </div>

                <h2 className="mt-2.5 font-display text-lg font-extrabold leading-snug text-[#0b2239]">
                  <Link href={`/${art.slug}/`} className="hover:text-[#0077b6]">
                    {art.title}
                  </Link>
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#476078] line-clamp-3">
                  {art.metaDescription}
                </p>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                  <time dateTime={art.publishedAt} className="font-mono text-[11px] text-slate-400">
                    {art.publishedAt}
                  </time>
                  <Link
                    href={`/${art.slug}/`}
                    className="font-display text-xs font-bold text-[#0b2239] hover:text-[#0077b6]"
                  >
                    Leer guía →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Clean HTML Crawlable Pagination */}
        {totalPages > 1 && (
          <nav
            className="flex flex-wrap items-center justify-center gap-2 pt-4"
            aria-label="Paginación"
          >
            {safePage > 1 && (
              <Link
                href={safePage === 2 ? `${basePath}/` : `${basePath}/pagina/${safePage - 1}/`}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-[#0b2239] hover:border-[#0077b6]"
              >
                ← Anterior
              </Link>
            )}
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <Link
                key={p}
                href={p === 1 ? `${basePath}/` : `${basePath}/pagina/${p}/`}
                aria-current={p === safePage ? "page" : undefined}
                className={`rounded-xl px-3.5 py-2 font-mono text-xs font-bold ${
                  p === safePage
                    ? "bg-[#081828] text-[#caf0f8]"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-[#0077b6]"
                }`}
              >
                {p}
              </Link>
            ))}
            {safePage < totalPages && (
              <Link
                href={`${basePath}/pagina/${safePage + 1}/`}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-[#0b2239] hover:border-[#0077b6]"
              >
                Siguiente →
              </Link>
            )}
          </nav>
        )}
      </div>
    </div>
  );
}
