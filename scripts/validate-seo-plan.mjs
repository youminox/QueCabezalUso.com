#!/usr/bin/env node
/**
 * 7-Gate Deep SEO Audit over data/seo-plan.json for QueCabezalUso.com (300 articles).
 */
import fs from "node:fs";
import path from "node:path";

const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");
const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const errors = [];
const warnings = [];

const LAUNCH_DATE = "2026-12-21";
const VALID_SUBTYPES = new Set([
  "single-product",
  "brand",
  "product-type",
  "top-ranking",
  "vs-comparison",
]);

const EXPECTED_SUBTYPES = {
  "top-ranking": 12,
  brand: 12,
  "product-type": 36,
  "single-product": 67,
  "vs-comparison": 33,
};

const EXPECTED_CLUSTERS = {
  "cabezales-oral-b": { total: 55, trans: 30, info: 25, day1: 11, imgs: 4 },
  "cabezales-sonicare-y-otras-marcas": { total: 49, trans: 26, info: 23, day1: 10, imgs: 3 },
  "cepillos-electricos": { total: 66, trans: 38, info: 28, day1: 13, imgs: 5 },
  "irrigadores-bucales-y-boquillas": { total: 57, trans: 32, info: 25, day1: 11, imgs: 4 },
  "cargadores-estuches-y-accesorios": { total: 40, trans: 20, info: 20, day1: 8, imgs: 2 },
  "higiene-interdental-y-cuidado-dental": { total: 33, trans: 14, info: 19, day1: 7, imgs: 2 },
};

// Gate 1: Exact approved counts (300 = 160 transactional + 140 informational)
const trans = plan.filter((x) => x.type === "transactional");
const info = plan.filter((x) => x.type === "informational");
if (plan.length !== 300) errors.push(`Expected 300 total, got ${plan.length}`);
if (trans.length !== 160) errors.push(`Expected 160 transactional, got ${trans.length}`);
if (info.length !== 140) errors.push(`Expected 140 informational, got ${info.length}`);

// Gate 2: Valid transactionalSubtype & real Amazon brands/models
const subtypeCounts = {};
for (const t of trans) {
  if (!VALID_SUBTYPES.has(t.transactionalSubtype)) {
    errors.push(`Transactional ${t.slug} has invalid transactionalSubtype: ${t.transactionalSubtype}`);
  } else {
    subtypeCounts[t.transactionalSubtype] = (subtypeCounts[t.transactionalSubtype] || 0) + 1;
  }
  if (!Array.isArray(t.amazonBrandsModels) || t.amazonBrandsModels.length < 3) {
    errors.push(`Transactional ${t.slug} has fewer than 3 amazonBrandsModels`);
  }
  if (t.minWords !== 1100) errors.push(`Transactional ${t.slug} must have minWords=1100`);
}
for (const [st, exp] of Object.entries(EXPECTED_SUBTYPES)) {
  if ((subtypeCounts[st] || 0) !== exp) {
    errors.push(`Subtype ${st}: expected ${exp}, got ${subtypeCounts[st] || 0}`);
  }
}
for (const i of info) {
  if (i.transactionalSubtype !== null) {
    errors.push(`Informational ${i.slug} must have transactionalSubtype=null`);
  }
  if (i.minWords !== 850) errors.push(`Informational ${i.slug} must have minWords=850`);
  if (i.requiresImage) errors.push(`Informational ${i.slug} must have requiresImage=false`);
  if (!Array.isArray(i.amazonBrandsModels) || i.amazonBrandsModels.length < 1) {
    errors.push(`Informational ${i.slug} must specify >=1 real Amazon product in amazonBrandsModels`);
  }
}

// Gate 3: Exact 20 images, all transactional & Day-1 indexed
const imgs = plan.filter((x) => x.requiresImage === true);
if (imgs.length !== 20) errors.push(`Expected exactly 20 requiresImage=true, got ${imgs.length}`);
for (const x of imgs) {
  if (x.type !== "transactional") errors.push(`Image item ${x.slug} is not transactional`);
  if (x.seoStatus !== "indexed") errors.push(`Image item ${x.slug} is not Day-1 indexed`);
  if (x.releaseAt !== LAUNCH_DATE) errors.push(`Image item ${x.slug} releaseAt != ${LAUNCH_DATE}`);
  if (!x.uniqueVisualBrief || x.uniqueVisualBrief.length < 40) {
    errors.push(`Image item ${x.slug} missing rich uniqueVisualBrief`);
  }
}
for (const x of plan) {
  if (!x.requiresImage && x.uniqueVisualBrief !== null) {
    errors.push(`Non-image item ${x.slug} must have uniqueVisualBrief: null`);
  }
}

// Gate 4: Day-1 active 60 (20%) across all 6 clusters + Vault 240 @ 60/mo (2/day) without same-cluster collisions
const day1 = plan.filter((x) => x.seoStatus === "indexed");
const vault = plan.filter((x) => x.seoStatus === "vault");
if (day1.length !== 60) errors.push(`Expected 60 Day-1 indexed (20%), got ${day1.length}`);
if (vault.length !== 240) errors.push(`Expected 240 vault (80%), got ${vault.length}`);

for (const [cid, exp] of Object.entries(EXPECTED_CLUSTERS)) {
  const cItems = plan.filter((x) => x.cluster === cid);
  const cTrans = cItems.filter((x) => x.type === "transactional");
  const cInfo = cItems.filter((x) => x.type === "informational");
  const cDay1 = cItems.filter((x) => x.seoStatus === "indexed");
  const cImgs = cItems.filter((x) => x.requiresImage);
  if (cItems.length !== exp.total) errors.push(`Cluster ${cid}: expected ${exp.total}, got ${cItems.length}`);
  if (cTrans.length !== exp.trans) errors.push(`Cluster ${cid} trans: expected ${exp.trans}, got ${cTrans.length}`);
  if (cInfo.length !== exp.info) errors.push(`Cluster ${cid} info: expected ${exp.info}, got ${cInfo.length}`);
  if (cDay1.length !== exp.day1) errors.push(`Cluster ${cid} day1: expected ${exp.day1}, got ${cDay1.length}`);
  if (cImgs.length !== exp.imgs) errors.push(`Cluster ${cid} imgs: expected ${exp.imgs}, got ${cImgs.length}`);
}

for (const x of day1) {
  if (x.releaseAt !== LAUNCH_DATE) errors.push(`Day-1 ${x.slug} releaseAt=${x.releaseAt} != ${LAUNCH_DATE}`);
}

const vaultByDate = new Map();
for (const x of vault) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(x.releaseAt)) errors.push(`Invalid releaseAt on ${x.slug}`);
  if (x.releaseAt <= LAUNCH_DATE) errors.push(`Vault ${x.slug} must release after ${LAUNCH_DATE} (${x.releaseAt})`);
  const arr = vaultByDate.get(x.releaseAt) || [];
  arr.push(x);
  vaultByDate.set(x.releaseAt, arr);
}
if (vaultByDate.size !== 120) {
  errors.push(`Expected 120 daily vault release dates (2/day), got ${vaultByDate.size}`);
}
for (const [dt, arr] of vaultByDate.entries()) {
  if (arr.length !== 2) errors.push(`Date ${dt} releases ${arr.length} vault items (expected exactly 2)`);
  if (arr.length === 2 && arr[0].cluster === arr[1].cluster) {
    errors.push(`Date ${dt} has same-cluster collision (${arr[0].cluster})`);
  }
}

// Gate 5 & 6: Chronological interlinking & 0 future links
const bySlug = new Map(plan.map((x) => [x.slug, x]));
for (const x of plan) {
  const rels = x.relatedClusterSlugs || [];
  if (rels.length < 3) errors.push(`${x.slug} has fewer than 3 relatedClusterSlugs`);
  for (const rel of rels) {
    const target = bySlug.get(rel);
    if (!target) {
      errors.push(`${x.slug} links to unknown slug ${rel}`);
    } else if (target.releaseAt > x.releaseAt) {
      errors.push(`${x.slug} (${x.releaseAt}) links to FUTURE vault slug ${rel} (${target.releaseAt})`);
    }
  }
}

// Gate 7: Zero cannibalization (unique slug, primaryKeyword, title & metaDescription lengths)
const seenSlugs = new Set();
const seenKw = new Set();
const seenTitles = new Set();
for (const x of plan) {
  if (!/^[a-z0-9-]+$/.test(x.slug)) errors.push(`Invalid slug format: ${x.slug}`);
  if (seenSlugs.has(x.slug)) errors.push(`Duplicate slug: ${x.slug}`);
  seenSlugs.add(x.slug);

  const kw = x.primaryKeyword.toLowerCase().trim();
  if (seenKw.has(kw)) errors.push(`Duplicate primaryKeyword: ${x.primaryKeyword}`);
  seenKw.add(kw);

  const tl = x.title.toLowerCase().trim();
  if (seenTitles.has(tl)) errors.push(`Duplicate title: ${x.title}`);
  seenTitles.add(tl);

  if (x.title.length < 32 || x.title.length > 72) {
    warnings.push(`Title length ${x.title.length} on ${x.slug}: ${x.title}`);
  }
  if (x.metaDescription.length < 120 || x.metaDescription.length > 165) {
    warnings.push(`Meta length ${x.metaDescription.length} on ${x.slug}`);
  }
}

console.log(`=== SEO PLAN AUDIT SUMMARY (QueCabezalUso.com) ===`);
console.log(`Total: ${plan.length} | Transactional: ${trans.length} | Informational: ${info.length}`);
console.log(`Subtypes:`, subtypeCounts);
console.log(`Images (requiresImage=true): ${imgs.length} | Day-1 Indexed: ${day1.length} | Vault: ${vault.length}`);
console.log(`Vault release dates: ${vaultByDate.size} (2/day = 60/month)`);
console.log(`Warnings: ${warnings.length} | Errors: ${errors.length}`);

if (warnings.length > 0) {
  console.log("Sample warnings:", warnings.slice(0, 10));
}
if (errors.length > 0) {
  console.error("ERRORS FOUND:");
  for (const e of errors.slice(0, 40)) console.error(" -", e);
  process.exit(1);
}
console.log("ALL 7 SEO AUDIT GATES PASSED!");
