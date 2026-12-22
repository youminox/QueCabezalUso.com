import type { Metadata } from "next";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Todas las Guías y Comparativas de Cabezales, Cepillos e Irrigadores",
  description:
    "Explora nuestra biblioteca actualizada de comparativas de cabezales Oral-B, Philips Sonicare, Xiaomi, Oclean, irrigadores Waterpik y guías técnicas de mantenimiento.",
  alternates: { canonical: `${SITE_URL}/guias/` },
  robots: { index: true, follow: true },
};

export default function GuiasIndexPage() {
  const articles = getPublishedArticleIndex().sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    return b.releaseAt.localeCompare(a.releaseAt);
  });

  return (
    <ClusterHubView
      title="Biblioteca de Guías y Comparativas Dentales"
      description="Todas las guías activas sobre compatibilidad de cabezales, cepillos eléctricos, irrigadores bucales, cargadores y cuidado interdental."
      articles={articles}
      currentPage={1}
      basePath="/guias"
    />
  );
}
