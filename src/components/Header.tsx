"use client";

import Link from "next/link";
import { useState } from "react";
import { CLUSTERS, SITE_DOMAIN } from "@/lib/site";
import { openChat } from "@/lib/chat-constants";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#081828]/95 text-white backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#00b4d8] to-[#0077b6] text-base font-black text-white shadow-md">
            🦷
          </span>
          <div>
            <p className="font-display text-base font-extrabold leading-none tracking-tight text-white">
              {SITE_DOMAIN}
            </p>
            <p className="font-mono text-[10px] text-[#caf0f8]/80">
              Cabezales · Cepillos · Irrigadores
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-5 text-xs font-semibold text-slate-200 lg:flex">
          <Link href="/compatibilidad/" className="text-[#7dd3fc] hover:text-white">
            Buscador Compatibilidad
          </Link>
          <Link href="/calculadora-recambios/" className="hover:text-[#7dd3fc]">
            Calculadora Anual
          </Link>
          <Link href="/cabezales-oral-b/" className="hover:text-[#7dd3fc]">
            Oral-B
          </Link>
          <Link href="/cabezales-sonicare-y-otras-marcas/" className="hover:text-[#7dd3fc]">
            Sonicare y Xiaomi
          </Link>
          <Link href="/cepillos-electricos/" className="hover:text-[#7dd3fc]">
            Cepillos
          </Link>
          <Link href="/irrigadores-bucales-y-boquillas/" className="hover:text-[#7dd3fc]">
            Irrigadores
          </Link>
          <Link href="/guias/" className="hover:text-[#7dd3fc]">
            Guías
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => openChat()}
            className="hidden rounded-xl border border-[#00b4d8]/50 bg-[#00b4d8]/15 px-3 py-1.5 font-display text-xs font-bold text-[#caf0f8] transition hover:bg-[#00b4d8]/25 sm:inline-flex"
          >
            Chat IA Dental
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-sm lg:hidden"
            aria-label="Abrir menú de navegación"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-white/10 bg-[#0f2740] px-4 py-4 lg:hidden">
          <div className="grid gap-2 text-sm">
            <Link
              href="/compatibilidad/"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg bg-[#0077b6]/25 px-3 py-2 font-bold text-[#caf0f8]"
            >
              🔍 Buscador de Compatibilidad
            </Link>
            <Link
              href="/calculadora-recambios/"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg bg-white/5 px-3 py-2 font-bold text-white"
            >
              🧮 Calculadora de Gasto Anual
            </Link>
            {CLUSTERS.map((c) => (
              <Link
                key={c.id}
                href={`/${c.id}/`}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-slate-200 hover:bg-white/5"
              >
                {c.icon} {c.shortName}
              </Link>
            ))}
            <Link
              href="/guias/"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-3 py-2 text-slate-200 hover:bg-white/5"
            >
              📚 Todas las Guías
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
