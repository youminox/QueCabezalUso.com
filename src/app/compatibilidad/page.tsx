import type { Metadata } from "next";
import Link from "next/link";
import HeadCompatibilityFinder from "@/components/HeadCompatibilityFinder";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import { SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Buscador Interactivo de Compatibilidad de Cabezales, Boquillas y Cargadores",
  description:
    "Comprueba en segundos qué cabezales, boquillas de irrigador y cargadores encajan en tu modelo exacto de Oral-B, Oral-B iO, Philips Sonicare, Waterpik, Xiaomi u Oclean.",
  alternates: { canonical: `${SITE_URL}/compatibilidad/` },
  robots: { index: true, follow: true },
};

export default function CompatibilidadPage() {
  return (
    <div className="pb-16">
      <section className="clinical-stage py-10 sm:py-14">
        <div className="dental-grid" aria-hidden="true" />
        <div className="wrap relative z-10">
          <nav className="flex items-center gap-2 font-mono text-xs text-slate-400">
            <Link href="/" className="hover:text-white">
              Inicio
            </Link>
            <span>/</span>
            <span className="text-[#caf0f8]">Buscador de Compatibilidad</span>
          </nav>
          <h1 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-5xl">
            Buscador de Compatibilidad de Cabezales y Recambios
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300">
            Introduce el nombre o código impreso bajo tu mango (Type 3756, 3758, 3767, HX6807,
            WP-660, T500) y comprueba al instante el cabezal exacto y el cargador compatible.
          </p>
        </div>
      </section>

      <HeadCompatibilityFinder />

      <div className="wrap space-y-6">
        <AmazonProductCard product={FEATURED_AMAZON_CATALOG["cabezales-sonicare-y-otras-marcas"]} />
      </div>
    </div>
  );
}
