#!/usr/bin/env node
/**
 * ISR Vault Management CLI for QueCabezalUso.com (inspired by fuxion.site)
 * Usage:
 *   node scripts/manage_vault.mjs status
 *   node scripts/manage_vault.mjs release --count 10
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const INDEX_PATH = path.join(ROOT, "data", "article-index.json");

const todayIso = new Date().toISOString().slice(0, 10);
const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const cmd = process.argv[2] || "status";

if (cmd === "status") {
  const active = plan.filter((p) => p.seoStatus === "indexed" || p.releaseAt <= todayIso);
  const locked = plan.filter((p) => p.seoStatus === "vault" && p.releaseAt > todayIso);
  const completed = plan.filter((p) => p.status === "completed");
  const byMonth = new Map();
  for (const p of locked) {
    const ym = p.releaseAt.slice(0, 7);
    byMonth.set(ym, (byMonth.get(ym) || 0) + 1);
  }
  console.log("=== QUECABEZALUSO.COM — ESTADO DE BÓVEDA ISR ===");
  console.log(`Fecha evaluación: ${todayIso}`);
  console.log(`Total plan: ${plan.length} | Redactados: ${completed.length}/${plan.length}`);
  console.log(`Activos hoy (indexables): ${active.length} | En bóveda (noindex): ${locked.length}`);
  console.log("Calendario mensual de liberaciones pendientes:");
  for (const [ym, count] of Array.from(byMonth.entries()).sort()) {
    console.log(`  - ${ym}: ${count} artículos`);
  }
  process.exit(0);
}

if (cmd === "release") {
  const idx = process.argv.indexOf("--count");
  const count = idx >= 0 ? Number(process.argv[idx + 1]) : 0;
  if (!Number.isInteger(count) || count <= 0) {
    console.error("Uso: node scripts/manage_vault.mjs release --count N");
    process.exit(1);
  }
  const locked = plan
    .filter((p) => p.seoStatus === "vault" && p.releaseAt > todayIso)
    .sort((a, b) => a.releaseAt.localeCompare(b.releaseAt))
    .slice(0, count);

  for (const item of locked) {
    item.seoStatus = "indexed";
    item.releaseAt = todayIso;
    const artFile = path.join(ARTICLES_DIR, `${item.slug}.json`);
    if (fs.existsSync(artFile)) {
      const art = JSON.parse(fs.readFileSync(artFile, "utf8"));
      art.seoStatus = "indexed";
      art.releaseAt = todayIso;
      art.publishedAt = todayIso;
      art.updatedAt = todayIso;
      fs.writeFileSync(artFile, JSON.stringify(art, null, 2) + "\n", "utf8");
    }
  }

  fs.writeFileSync(
    PLAN_PATH,
    "[\n" + plan.map((p) => JSON.stringify(p)).join(",\n") + "\n]\n",
    "utf8"
  );

  if (fs.existsSync(INDEX_PATH)) {
    const idxData = JSON.parse(fs.readFileSync(INDEX_PATH, "utf8"));
    const map = new Map(plan.map((p) => [p.slug, p]));
    for (const row of idxData) {
      const p = map.get(row.slug);
      if (p) {
        row.seoStatus = p.seoStatus;
        row.releaseAt = p.releaseAt;
        row.publishedAt = p.releaseAt;
        row.updatedAt = p.releaseAt;
      }
    }
    fs.writeFileSync(INDEX_PATH, JSON.stringify(idxData, null, 2) + "\n", "utf8");
  }

  console.log(`Liberados manualmente ${locked.length} artículos a fecha ${todayIso}.`);
  process.exit(0);
}

console.error(`Comando desconocido: ${cmd}. Usa 'status' o 'release --count N'.`);
process.exit(1);
