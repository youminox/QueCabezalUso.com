"use client";

import { useMemo, useState } from "react";
import AmazonButton from "@/components/AmazonButton";

interface EcosystemPricing {
  id: string;
  label: string;
  handleCostEur: number;
  retailHeadEur: number;
  amazonPackHeadEur: number;
  packLabel: string;
  queryES: string;
  queryUS: string;
}

const ECOSYSTEMS: EcosystemPricing[] = [
  {
    id: "oralb-std-orig",
    label: "Oral-B Estándar (CrossAction / Sensi) — Original",
    handleCostEur: 55,
    retailHeadEur: 5.5,
    amazonPackHeadEur: 2.95,
    packLabel: "Pack Ahorro 10 cabezales Oral-B CrossAction / Sensitive Clean",
    queryES: "Oral-B CrossAction CleanMaximiser pack 10 originales",
    queryUS: "Oral-B CrossAction Brush Heads 10 Count",
  },
  {
    id: "oralb-std-comp",
    label: "Oral-B Estándar — Compatibles Amazon (vikicon/Demirdental)",
    handleCostEur: 55,
    retailHeadEur: 2.2,
    amazonPackHeadEur: 0.95,
    packLabel: "Pack 16 cabezales compatibles Oral-B Estándar",
    queryES: "vikicon cabezales compatibles Oral-B pack 16",
    queryUS: "Replacement Brush Heads for Oral-B 16 Pack",
  },
  {
    id: "oralb-io-orig",
    label: "Oral-B iO (Ultimate Clean / Gentle Care) — Original",
    handleCostEur: 110,
    retailHeadEur: 9.8,
    amazonPackHeadEur: 6.4,
    packLabel: "Pack Ahorro 6 u 8 cabezales Oral-B iO Originales",
    queryES: "Oral-B iO Ultimate Clean pack 6 originales",
    queryUS: "Oral-B iO Ultimate Clean 6 Count Replacement Heads",
  },
  {
    id: "sonicare-orig",
    label: "Philips Sonicare (C2 / W2 / G3 / A3) — Original BrushSync",
    handleCostEur: 75,
    retailHeadEur: 8.9,
    amazonPackHeadEur: 5.6,
    packLabel: "Pack 4 u 8 cabezales Philips Sonicare C2 / W2 Originales",
    queryES: "Philips Sonicare C2 Optimal Plaque Defense HX9024 pack 8",
    queryUS: "Philips Sonicare C2 Replacement Brush Heads 8 Pack",
  },
  {
    id: "xiaomi-oclean",
    label: "Xiaomi (T500/T700) u Oclean (P1/P3) — Original",
    handleCostEur: 52,
    retailHeadEur: 5.0,
    amazonPackHeadEur: 3.1,
    packLabel: "Pack 6 cabezales originales Xiaomi / Oclean",
    queryES: "Oclean Xiaomi cabezales originales pack 6",
    queryUS: "Oclean Xiaomi Original Replacement Brush Heads 6 Pack",
  },
];

export default function AnnualReplacementCalculator() {
  const [people, setPeople] = useState<number>(2);
  const [ecosystemId, setEcosystemId] = useState<string>("oralb-std-orig");
  const [monthsPerHead, setMonthsPerHead] = useState<number>(3);
  const [includeIrrigator, setIncludeIrrigator] = useState<boolean>(false);

  const eco = useMemo(
    () => ECOSYSTEMS.find((e) => e.id === ecosystemId) || ECOSYSTEMS[0],
    [ecosystemId]
  );

  const calc = useMemo(() => {
    const headsPerPersonYear = Math.round((12 / monthsPerHead) * 10) / 10;
    const totalHeadsYear = Math.ceil(people * headsPerPersonYear);
    const irrigatorNozzlesYear = includeIrrigator ? people * 2 : 0;
    const irrigatorRetailEur = irrigatorNozzlesYear * 7.5;
    const irrigatorAmazonEur = irrigatorNozzlesYear * 4.5;

    const annualRetail = totalHeadsYear * eco.retailHeadEur + irrigatorRetailEur;
    const annualAmazon = totalHeadsYear * eco.amazonPackHeadEur + irrigatorAmazonEur;
    const annualSavings = Math.max(0, annualRetail - annualAmazon);
    const threeYearTotalAmazon = eco.handleCostEur * Math.min(people, 2) + annualAmazon * 3;
    const costPerBrushCents = (annualAmazon / (people * 730)) * 100;

    return {
      totalHeadsYear,
      irrigatorNozzlesYear,
      annualRetail,
      annualAmazon,
      annualSavings,
      threeYearTotalAmazon,
      costPerBrushCents,
    };
  }, [people, eco, monthsPerHead, includeIrrigator]);

  return (
    <section id="calculadora" className="scroll-mt-24 py-10">
      <div className="wrap">
        <div className="dental-card overflow-hidden border-[#10b981]/35 bg-gradient-to-br from-white via-[#f4f9fc] to-white p-6 sm:p-9">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full bg-emerald-900 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-100">
              🧮 Herramienta 2 · Coste Real a 1 y 3 Años
            </span>
            <h2 className="mt-3 font-display text-2xl font-extrabold text-[#0b2239] sm:text-4xl">
              Calculadora del Gasto Anual en Cabezales y Boquillas
            </h2>
            <p className="mt-2 text-sm text-[#476078]">
              Un cepillo eléctrico puede parecer barato al comprarlo y costar el doble en 3 años por
              sus recambios. Calcula tu gasto exacto en casa y cuánto ahorras comprando Packs Ahorro
              XXL en Amazon frente a blísters sueltos.
            </p>
          </div>

          <div className="mt-7 grid gap-8 lg:grid-cols-12">
            {/* Inputs */}
            <div className="space-y-5 lg:col-span-6">
              <div>
                <label
                  htmlFor="calc-eco"
                  className="block font-mono text-xs font-bold uppercase tracking-wider text-slate-600"
                >
                  Ecosistema de cepillo y recambios
                </label>
                <select
                  id="calc-eco"
                  value={ecosystemId}
                  onChange={(e) => setEcosystemId(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-[#bcd4e6] bg-white px-3.5 py-3 text-sm font-semibold text-[#0b2239] focus:border-[#0077b6] focus:outline-none"
                >
                  {ECOSYSTEMS.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="calc-people"
                    className="font-mono text-xs font-bold uppercase tracking-wider text-slate-600"
                  >
                    Personas en casa usando cepillo eléctrico
                  </label>
                  <span className="rounded-lg bg-[#081828] px-2.5 py-0.5 font-mono text-xs font-bold text-[#caf0f8]">
                    {people} {people === 1 ? "persona" : "personas"}
                  </span>
                </div>
                <input
                  id="calc-people"
                  type="range"
                  min={1}
                  max={6}
                  step={1}
                  value={people}
                  onChange={(e) => setPeople(Number(e.target.value))}
                  className="mt-2.5 w-full accent-[#0077b6]"
                />
                <div className="flex justify-between font-mono text-[10px] text-slate-400">
                  <span>1</span>
                  <span>2</span>
                  <span>3</span>
                  <span>4</span>
                  <span>5</span>
                  <span>6</span>
                </div>
              </div>

              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-slate-600">
                  Frecuencia de renovación del cabezal
                </p>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {[
                    { m: 2, label: "Cada 2 meses", sub: "Brackets / desgaste" },
                    { m: 3, label: "Cada 3 meses", sub: "Estándar ADA" },
                    { m: 4, label: "Cada 4 meses", sub: "Uso suave" },
                  ].map((opt) => (
                    <button
                      key={opt.m}
                      type="button"
                      onClick={() => setMonthsPerHead(opt.m)}
                      className={`rounded-xl border p-2.5 text-left transition ${
                        monthsPerHead === opt.m
                          ? "border-[#0077b6] bg-[#0077b6] text-white"
                          : "border-slate-200 bg-white text-[#0b2239] hover:border-[#00b4d8]"
                      }`}
                    >
                      <p className="font-display text-xs font-extrabold">{opt.label}</p>
                      <p
                        className={`mt-0.5 text-[10px] ${
                          monthsPerHead === opt.m ? "text-sky-100" : "text-slate-500"
                        }`}
                      >
                        {opt.sub}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-white p-3.5 text-sm">
                <input
                  type="checkbox"
                  checked={includeIrrigator}
                  onChange={(e) => setIncludeIrrigator(e.target.checked)}
                  className="h-4 w-4 accent-[#0077b6]"
                />
                <span className="font-medium text-[#0b2239]">
                  Incluir boquillas de irrigador bucal (2 boquillas/año por persona)
                </span>
              </label>
            </div>

            {/* Output Summary */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl bg-[#081828] p-6 text-white shadow-xl">
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#7dd3fc]">
                  Resumen Anual Estimado del Hogar
                </p>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                    <p className="font-mono text-[10px] uppercase text-slate-400">
                      Cabezales al año
                    </p>
                    <p className="mt-1 font-display text-3xl font-extrabold text-white">
                      {calc.totalHeadsYear}
                    </p>
                    {calc.irrigatorNozzlesYear > 0 && (
                      <p className="font-mono text-[10px] text-[#7dd3fc]">
                        + {calc.irrigatorNozzlesYear} boquillas irrigador
                      </p>
                    )}
                  </div>

                  <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/15 p-4">
                    <p className="font-mono text-[10px] uppercase text-emerald-200">
                      Gasto con Pack XXL
                    </p>
                    <p className="mt-1 font-display text-3xl font-extrabold text-emerald-300">
                      {calc.annualAmazon.toFixed(0)} €/$
                    </p>
                    <p className="font-mono text-[10px] text-emerald-100/80">
                      ≈ {calc.costPerBrushCents.toFixed(1)} cént./cepillado
                    </p>
                  </div>
                </div>

                <div className="mt-4 space-y-2 rounded-xl border border-white/10 bg-white/5 p-4 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-300">En blísters pequeños (2–4 uds):</span>
                    <span className="font-mono font-bold text-slate-200 line-through">
                      {calc.annualRetail.toFixed(0)} €/$ al año
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-emerald-300">Ahorro anual con Pack Ahorro Amazon:</span>
                    <span className="font-mono font-extrabold text-emerald-300">
                      +{calc.annualSavings.toFixed(0)} €/$ / año
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-white/10 pt-2">
                    <span className="text-slate-300">Coste total a 3 años (equipo + recambios):</span>
                    <span className="font-mono font-bold text-[#caf0f8]">
                      ~{calc.threeYearTotalAmazon.toFixed(0)} €/$
                    </span>
                  </div>
                </div>

                <div className="mt-5">
                  <p className="mb-2.5 text-xs text-slate-300">
                    Recomendación óptima: <strong className="text-white">{eco.packLabel}</strong>
                  </p>
                  <AmazonButton
                    spec={{ queryES: eco.queryES, queryUS: eco.queryUS }}
                    label="Ver Pack Ahorro en Amazon"
                    size="md"
                    showRegionToggle
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
