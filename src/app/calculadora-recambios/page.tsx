import type { Metadata } from "next";
import Link from "next/link";
import AnnualReplacementCalculator from "@/components/AnnualReplacementCalculator";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import { SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Calculadora del Gasto Anual en Cabezales y Recambios de Cepillo Eléctrico",
  description:
    "Calcula cuánto gastas al año y en 3 años en cabezales Oral-B, Oral-B iO, Philips Sonicare, Xiaomi, Oclean y boquillas de irrigador comparando packs ahorro XXL.",
  alternates: { canonical: `${SITE_URL}/calculadora-recambios/` },
  robots: { index: true, follow: true },
};

export default function CalculadoraRecambiosPage() {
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
            <span className="text-[#caf0f8]">Calculadora Anual de Recambios</span>
          </nav>
          <h1 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-5xl">
            Calculadora del Gasto Anual en Cabezales de Recambio
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300">
            Estima el número real de cabezales y boquillas que necesita tu hogar cada año y compara
            el coste total de propiedad a 3 años antes de elegir ecosistema.
          </p>
        </div>
      </section>

      <AnnualReplacementCalculator />

      <div className="wrap space-y-6">
        <AmazonProductCard product={FEATURED_AMAZON_CATALOG["cepillos-electricos"]} />
      </div>
    </div>
  );
}
