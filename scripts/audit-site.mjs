#!/usr/bin/env node
/**
 * Full Site SEO & Technical Audit for QueCabezalUso.com
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const INDEX_PATH = path.join(ROOT, "data", "article-index.json");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const IMAGES_DIR = path.join(ROOT, "public", "images", "articles");
const MAX_BYTES = 100 * 1024;

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const index = fs.existsSync(INDEX_PATH) ? JSON.parse(fs.readFileSync(INDEX_PATH, "utf8")) : [];
const prompts = fs.existsSync(USED_PROMPTS_PATH)
  ? JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"))
  : [];

const errors = [];

const articleFiles = fs.existsSync(ARTICLES_DIR)
  ? fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json"))
  : [];
const imageFiles = fs.existsSync(IMAGES_DIR)
  ? fs.readdirSync(IMAGES_DIR).filter((f) => f.endsWith(".webp"))
  : [];

if (articleFiles.length !== plan.length) {
  errors.push(`Articles on disk (${articleFiles.length}) != plan length (${plan.length})`);
}
if (index.length !== plan.length) {
  errors.push(`article-index.json (${index.length}) != plan length (${plan.length})`);
}
if (imageFiles.length !== 20) {
  errors.push(`Expected strictly 20 WebP images on disk, found ${imageFiles.length}`);
}

for (const img of imageFiles) {
  const bytes = fs.statSync(path.join(IMAGES_DIR, img)).size;
  if (bytes >= MAX_BYTES || bytes === 0) {
    errors.push(`Image ${img} invalid size: ${bytes} bytes (must be >0 and <102400)`);
  }
}

const bySlug = new Map(plan.map((p) => [p.slug, p]));
let minTransWords = Infinity;
let minInfoWords = Infinity;

for (const item of plan) {
  if (item.status !== "completed") {
    errors.push(`Plan item not completed: ${item.slug}`);
  }
  const f = path.join(ARTICLES_DIR, `${item.slug}.json`);
  if (!fs.existsSync(f)) {
    errors.push(`Missing JSON file: ${item.slug}`);
    continue;
  }
  const art = JSON.parse(fs.readFileSync(f, "utf8"));
  if (item.type === "transactional") {
    minTransWords = Math.min(minTransWords, art.wordCount || 0);
    if ((art.wordCount || 0) < 1100) errors.push(`${item.slug} wordCount=${art.wordCount} < 1100`);
  } else {
    minInfoWords = Math.min(minInfoWords, art.wordCount || 0);
    if ((art.wordCount || 0) < 850) errors.push(`${item.slug} wordCount=${art.wordCount} < 850`);
    if (art.image) errors.push(`Informational ${item.slug} must NOT have an image`);
  }
  if (item.requiresImage && !art.image) {
    errors.push(`Featured image article ${item.slug} missing verified image path`);
  }
  if (!item.requiresImage && art.image) {
    errors.push(`Non-image article ${item.slug} should NOT have an image`);
  }
  for (const rs of art.relatedSlugs || []) {
    const target = bySlug.get(rs);
    if (!target || target.releaseAt > item.releaseAt) {
      errors.push(`${item.slug} (${item.releaseAt}) links to invalid/future slug ${rs}`);
    }
  }
}

const uniqueSignatures = new Set(prompts.map((p) => p.signature));
if (prompts.length !== 20 || uniqueSignatures.size !== 20) {
  errors.push(`used-image-prompts.json must have 20 unique visual signatures (got ${prompts.length}/${uniqueSignatures.size})`);
}

console.log("=== QUECABEZALUSO.COM — FULL SITE AUDIT ===");
console.log(`Articles on disk: ${articleFiles.length}/${plan.length} | Index: ${index.length}`);
console.log(`Images on disk: ${imageFiles.length}/20 (all < 100 KB) | Unique visual prompts: ${uniqueSignatures.size}/20`);
console.log(`Min words -> Transactional: ${minTransWords} (min 1100) | Informational: ${minInfoWords} (min 850)`);
console.log(`Day-1 indexed: ${plan.filter((p) => p.seoStatus === "indexed").length} | Vault: ${plan.filter((p) => p.seoStatus === "vault").length}`);
console.log(`Errors: ${errors.length}`);
if (errors.length > 0) {
  for (const e of errors.slice(0, 40)) console.error(" -", e);
  process.exit(1);
}
console.log("SITE AUDIT PASSED 100%!");
