"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import AmazonButton from "@/components/AmazonButton";
import {
  BRAND_GROUPS,
  COMPATIBILITY_DB,
  DENTAL_NEEDS,
  type DentalNeedId,
} from "@/lib/compatibility-database";
import { SELECT_BRAND_EVENT } from "@/lib/chat-constants";

export default function HeadCompatibilityFinder() {
  const [selectedBrand, setSelectedBrand] = useState<string>("oral-b");
  const [selectedEntryId, setSelectedEntryId] = useState<string>("oral-b-estandar");
  const [selectedNeed, setSelectedNeed] = useState<DentalNeedId>("placa");
  const [searchTerm, setSearchTerm] = useState<string>("");

  useEffect(() => {
    const handler = (ev: Event) => {
      const custom = ev as CustomEvent<{ brandId?: string }>;
      const brandId = custom?.detail?.brandId;
      if (brandId) {
        setSelectedBrand(brandId);
        const first = COMPATIBILITY_DB.find((e) => e.brandId === brandId);
        if (first) setSelectedEntryId(first.id);
        setSearchTerm("");
      }
    };
    window.addEventListener(SELECT_BRAND_EVENT, handler);
    return () => window.removeEventListener(SELECT_BRAND_EVENT, handler);
  }, []);

  const searchMatches = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return [];
    return COMPATIBILITY_DB.filter((entry) => {
      const haystack = [
        entry.brandName,
        entry.seriesName,
        ...entry.modelExamples,
        ...entry.typeCodes,
        entry.mountSystem,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [searchTerm]);

  const brandEntries = useMemo(
    () => COMPATIBILITY_DB.filter((e) => e.brandId === selectedBrand),
    [selectedBrand]
  );

  const activeEntry = useMemo(() => {
    return (
      COMPATIBILITY_DB.find((e) => e.id === selectedEntryId) ||
      brandEntries[0] ||
      COMPATIBILITY_DB[0]
    );
  }, [selectedEntryId, brandEntries]);

  const rec = activeEntry.recommendations[selectedNeed];

  const handleSelectBrand = (brandId: string) => {
    setSelectedBrand(brandId);
    const first = COMPATIBILITY_DB.find((e) => e.brandId === brandId);
    if (first) setSelectedEntryId(first.id);
  };

  return (
    <section id="compatibilidad" className="scroll-mt-24 py-14">
      <div className="wrap">
        <div className="dental-card overflow-hidden border-[#00b4d8]/35 p-6 sm:p-9">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-100 pb-6">
            <div>
              <span className="inline-flex rounded-full bg-[#081828] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#caf0f8]">
                🔍 Herramienta 1 · Verificador Instantáneo
              </span>
              <h2 className="mt-3 font-display text-2xl font-extrabold text-[#0b2239] sm:text-4xl">
                Buscador Interactivo de Compatibilidad de Cabezales y Repuestos
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#476078]">
                Busca por nombre de modelo o código impreso bajo el mango (ej.{" "}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs">
                  Type 3756
                </code>
                ,{" "}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs">
                  iO 5
                </code>
                ,{" "}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs">
                  HX6807
                </code>
                ,{" "}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs">
                  WP-660
                </code>
                ,{" "}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs">
                  T500
                </code>
                ) o elige tu ecosistema paso a paso.
              </p>
            </div>
            <div className="w-full sm:w-80">
              <label
                htmlFor="quick-model-search"
                className="block font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500"
              >
                Filtro rápido por modelo o código
              </label>
              <input
                id="quick-model-search"
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Ej: Pro 3, iO 8, 3758, HX6807, WP-660..."
                className="mt-1.5 w-full rounded-xl border border-[#bcd4e6] bg-[#f4f9fc] px-3.5 py-2.5 text-sm text-[#0b2239] placeholder:text-slate-400 focus:border-[#0077b6] focus:bg-white focus:outline-none"
              />
              {searchTerm.trim().length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {searchMatches.length > 0 ? (
                    searchMatches.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => {
                          setSelectedBrand(m.brandId);
                          setSelectedEntryId(m.id);
                          setSearchTerm("");
                        }}
                        className="rounded-lg border border-[#0077b6]/30 bg-sky-50 px-2.5 py-1 text-left font-mono text-[11px] font-bold text-[#005b8f] hover:bg-sky-100"
                      >
                        ✓ {m.seriesName.split("(")[0].trim()}
                      </button>
                    ))
                  ) : (
                    <span className="font-mono text-[11px] text-amber-700">
                      Sin coincidencia directa — selecciona tu marca abajo o usa el Chat IA.
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="mt-6 grid gap-8 lg:grid-cols-12">
            {/* Selectors */}
            <div className="space-y-6 lg:col-span-5">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
                  1. Selecciona tu marca
                </p>
                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  {BRAND_GROUPS.map((b) => {
                    const active = b.id === selectedBrand;
                    return (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => handleSelectBrand(b.id)}
                        className={`rounded-xl border px-3 py-2.5 text-left transition ${
                          active
                            ? "border-[#0077b6] bg-[#081828] text-white shadow-md"
                            : "border-slate-200 bg-white text-[#0b2239] hover:border-[#00b4d8]"
                        }`}
                      >
                        <p className="font-display text-xs font-extrabold">{b.name}</p>
                        <p
                          className={`mt-0.5 truncate font-mono text-[10px] ${
                            active ? "text-[#caf0f8]" : "text-slate-500"
                          }`}
                        >
                          {b.badge}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
                  2. Elige tu serie o familia de mango
                </p>
                <div className="mt-2.5 space-y-2">
                  {brandEntries.map((entry) => {
                    const active = entry.id === activeEntry.id;
                    return (
                      <button
                        key={entry.id}
                        type="button"
                        onClick={() => setSelectedEntryId(entry.id)}
                        className={`w-full rounded-xl border p-3 text-left transition ${
                          active
                            ? "border-[#0077b6] bg-sky-50/90 ring-2 ring-[#0077b6]/20"
                            : "border-slate-200 bg-white hover:border-[#00b4d8]"
                        }`}
                      >
                        <p className="font-display text-sm font-extrabold text-[#0b2239]">
                          {entry.seriesName}
                        </p>
                        <p className="mt-1 font-mono text-[11px] text-slate-500">
                          Códigos frecuentes: {entry.typeCodes.join(" · ")}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
                  3. ¿Qué objetivo o repuesto buscas?
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {DENTAL_NEEDS.map((n) => {
                    const active = n.id === selectedNeed;
                    return (
                      <button
                        key={n.id}
                        type="button"
                        onClick={() => setSelectedNeed(n.id)}
                        className={`rounded-full border px-3 py-1.5 font-display text-xs font-bold transition ${
                          active
                            ? "border-[#0077b6] bg-[#0077b6] text-white"
                            : "border-slate-200 bg-white text-slate-700 hover:border-[#00b4d8]"
                        }`}
                      >
                        {n.shortLabel}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Result Card */}
            <div className="lg:col-span-7">
              <div className="flex h-full flex-col justify-between rounded-2xl border border-[#bcd4e6] bg-[#f4f9fc] p-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-emerald-100 px-3 py-1 font-mono text-[11px] font-bold text-emerald-900">
                      ✓ Compatibilidad Verificada
                    </span>
                    <span className="font-mono text-xs font-semibold text-[#005b8f]">
                      Código / Referencia: {rec.code}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-extrabold text-[#0b2239]">
                    {rec.originalModel}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">{rec.why}</p>

                  {/* Critical Compatibility Warning */}
                  <div className="mt-5 rounded-xl border-l-4 border-[#ea580c] bg-orange-50 px-4 py-3 text-xs leading-relaxed text-orange-950">
                    <strong>⚠️ Alerta de Incompatibilidad:</strong> {activeEntry.criticalWarning}
                  </div>

                  {/* Specs Matrix */}
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                      <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
                        Sistema de Anclaje
                      </p>
                      <p className="mt-1 text-xs font-semibold text-[#0b2239]">
                        {activeEntry.mountSystem}
                      </p>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                      <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
                        Cargador Compatible
                      </p>
                      <p className="mt-1 text-xs font-semibold text-[#0b2239]">
                        {activeEntry.chargerSpec}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 rounded-xl border border-slate-200 bg-white p-3.5">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Modelos incluidos en esta familia
                    </p>
                    <p className="mt-1 text-xs text-slate-700">
                      {activeEntry.modelExamples.join(" · ")}
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-3 border-t border-slate-200 pt-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <AmazonButton
                      spec={{ queryES: rec.queryES, queryUS: rec.queryUS }}
                      label="Ver recambio original en Amazon"
                      size="md"
                      showRegionToggle
                    />
                    {rec.guideSlug && (
                      <Link
                        href={`/${rec.guideSlug}/`}
                        className="rounded-xl border border-[#0077b6]/35 bg-white px-4 py-2.5 font-display text-xs font-bold text-[#005b8f] hover:bg-sky-50"
                      >
                        Leer análisis técnico →
                      </Link>
                    )}
                  </div>

                  {rec.budgetAlternative && (
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-dashed border-slate-300 bg-white/80 px-4 py-3 text-xs">
                      <div>
                        <span className="font-mono text-[10px] font-bold uppercase text-emerald-700">
                          Alternativa Ahorro Compatible
                        </span>
                        <p className="font-semibold text-[#0b2239]">{rec.budgetAlternative.name}</p>
                      </div>
                      <AmazonButton
                        spec={{
                          queryES: rec.budgetAlternative.queryES,
                          queryUS: rec.budgetAlternative.queryUS,
                        }}
                        label="Ver pack compatible"
                        variant="outline"
                        size="sm"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
