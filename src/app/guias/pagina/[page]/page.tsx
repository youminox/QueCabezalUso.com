import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticleIndex } from "@/lib/articles";
import { ITEMS_PER_HUB_PAGE, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const { page } = await params;
  const pageNum = Number(page) || 1;
  return {
    title: `Guías y Comparativas Dentales — Página ${pageNum}`,
    description: `Página ${pageNum} del archivo completo de guías de cabezales, cepillos eléctricos e irrigadores en QueCabezalUso.com.`,
    alternates: { canonical: `${SITE_URL}/guias/pagina/${pageNum}/` },
    robots: { index: true, follow: true },
  };
}

export default async function GuiasPaginatedPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  const pageNum = Number(page);
  const articles = getPublishedArticleIndex().sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    return b.releaseAt.localeCompare(a.releaseAt);
  });
  const totalPages = Math.max(1, Math.ceil(articles.length / ITEMS_PER_HUB_PAGE));
  if (!Number.isInteger(pageNum) || pageNum < 2 || pageNum > totalPages) {
    notFound();
  }

  return (
    <ClusterHubView
      title={`Biblioteca de Guías Dentales (Página ${pageNum})`}
      description="Archivo completo paginado de análisis de productos y guías técnicas de higiene dental."
      articles={articles}
      currentPage={pageNum}
      basePath="/guias"
    />
  );
}
