"use client";

import Link from "next/link";
import { openChat, selectBrandInFinder } from "@/lib/chat-constants";

export default function DentalHero({ publishedCount }: { publishedCount: number }) {
  return (
    <section
      className="clinical-stage py-14 sm:py-20"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
      }}
    >
      <div className="dental-grid" aria-hidden="true" />
      <div className="wrap relative z-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#00b4d8]/40 bg-[#00b4d8]/15 px-3.5 py-1.5 font-mono text-[11px] font-bold text-[#caf0f8]">
              <span>🦷 Guía Especializada en Español</span>
              <span className="opacity-50">·</span>
              <span>{publishedCount} Guías y Comparativas Activas</span>
            </div>

            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-6xl">
              Descubre exactamente{" "}
              <span className="bg-gradient-to-r from-[#7dd3fc] via-[#34d399] to-[#caf0f8] bg-clip-text text-transparent">
                qué cabezal, boquilla o cargador
              </span>{" "}
              encaja en tu cepillo
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Evita comprar recambios incompatibles entre <strong>Oral-B estándar e iO</strong>,
              descifra los códigos <strong>C2/C3/W2/G3/A3 de Philips Sonicare</strong>, verifica tu
              cargador (<strong>3757 vs 3768 vs HX6100</strong>) y calcula cuánto ahorrarás al año
              en packs de Amazon.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#compatibilidad"
                className="inline-flex items-center gap-2 rounded-xl bg-[#ea580c] px-5 py-3 font-display text-sm font-extrabold text-white shadow-lg shadow-[#ea580c]/30 transition hover:-translate-y-0.5 hover:bg-[#c2410c]"
              >
                <span>🔍 Comprobar mi Modelo Ahora</span>
              </a>
              <a
                href="#calculadora"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3 font-display text-sm font-bold text-white backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/15"
              >
                <span>🧮 Calcular Gasto Anual</span>
              </a>
              <button
                type="button"
                onClick={() =>
                  openChat("Tengo un cepillo eléctrico y no sé qué cabezal ni cargador le corresponde")
                }
                className="inline-flex items-center gap-2 rounded-xl border border-[#00b4d8]/45 bg-[#00b4d8]/15 px-4 py-3 font-display text-sm font-bold text-[#caf0f8] transition hover:bg-[#00b4d8]/25"
              >
                <span>💬 Preguntar al Chat IA</span>
              </button>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-2 text-xs">
              <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                Accesos rápidos por marca:
              </span>
              {[
                { id: "oral-b", label: "Oral-B / iO" },
                { id: "philips-sonicare", label: "Philips Sonicare" },
                { id: "waterpik", label: "Waterpik" },
                { id: "xiaomi", label: "Xiaomi" },
                { id: "oclean", label: "Oclean" },
              ].map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => selectBrandInFinder(b.id)}
                  className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] text-slate-200 transition hover:border-[#00b4d8] hover:text-white"
                >
                  {b.label}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="clinical-glass p-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#7dd3fc]">
                  Mapa Rápido de Anclajes Reales
                </span>
                <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-300">
                  Verificado 2026
                </span>
              </div>

              <div className="mt-4 space-y-3 text-xs">
                <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                  <p className="font-mono text-[11px] font-bold text-[#7dd3fc]">
                    Oral-B Estándar (Vitality · Pro 1–3 · Smart · Genius)
                  </p>
                  <p className="mt-1 text-slate-200">
                    Cabezales <strong>EB50 / EB60 / EB20 / EB18 / OD17</strong> · Cargador{" "}
                    <strong>Braun 3757</strong>. No sirven cabezales iO.
                  </p>
                </div>

                <div className="rounded-xl border border-amber-400/30 bg-amber-500/10 p-3.5">
                  <p className="font-mono text-[11px] font-bold text-amber-300">
                    Oral-B iO (Series 2 a 10) — Regla de Oro del Cargador
                  </p>
                  <p className="mt-1 text-slate-200">
                    Solo cabezales <strong>Oral-B iO</strong>. Mangos <strong>iO 2–6</strong> usan
                    base clásica <strong>3757</strong>; <strong>iO 7–10</strong> usan disco plano{" "}
                    <strong>3768</strong>.
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                  <p className="font-mono text-[11px] font-bold text-emerald-300">
                    Philips Sonicare Click-On (2100 · 3100 · 4300 · 9000 · 9900)
                  </p>
                  <p className="mt-1 text-slate-200">
                    Universales <strong>C1 / C2 / C3 / W2 / G3 / A3</strong> con chip BrushSync.
                    Excepción: <strong>Philips One (BH1022)</strong>.
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between pt-2 text-[11px] text-slate-300">
                <span>España (Amazon.es) y América (Amazon.com)</span>
                <Link href="/guias/" className="font-bold text-[#7dd3fc] hover:underline">
                  Ver biblioteca →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
