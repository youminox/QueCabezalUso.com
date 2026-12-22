#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for QueCabezalUso.com
 * STRICT SAFETY RULES:
 * 1. ONLY runs for items with type === "transactional" AND requiresImage === true.
 * 2. HARD CEILING: MAX_TOTAL_IMAGES = 20 across the entire project. Refuses any API call once 20 images exist.
 * 3. Calls Supabase Edge Function `quecabezaluso-images` (gpt-image-2.5-flare, quality="low", output_format="webp").
 * 4. Compresses via `sharp` to strictly < 100 KB (< 102,400 bytes) and logs distinct visual specs in data/used-image-prompts.json.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/quecabezaluso-images";
const TOKEN = process.env.QCU_IMG_TOKEN || "qcu-img-2026";
const MAX_BYTES = 100 * 1024;
export const MAX_TOTAL_IMAGES = 20;

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const SEO_PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm eye-level modern bathroom vanity framing",
  "50mm shallow depth-of-field close-up highlighting crisp nylon bristles and ergonomic handle grip",
  "three-quarter wide bright Scandinavian bathroom countertop perspective",
  "clean 45-degree diagonal honed travertine sink composition",
  "85mm crisp detail shot focusing on brush head attachment shaft and clean ceramic tray",
  "overhead flat-lay organized dental hygiene gear arrangement on pale limestone",
  "low-angle shot looking across a bright minimalist washbasin and frosted glass tumbler",
  "side-profile framing emphasizing sleek matte handle controls and water flosser reservoir",
  "candid three-quarter sunlit morning vanity view with neatly folded cotton hand towel",
  "tight horizontal editorial framing next to white ceramic soap dish and chrome faucet",
];

const LIGHTINGS = [
  "soft diffused morning sunlight streaming through a frosted bathroom window",
  "crisp neutral 5000K daylight illuminating authentic matte plastic and brushed metal finishes",
  "warm late-afternoon golden light reflecting softly off glazed porcelain tiles",
  "bright Scandinavian natural skylight illumination inside a tidy modern bath",
  "balanced soft directional studio fill showing true crisp bristle geometry",
  "fresh cool coastal morning light casting soft realistic shadows on travertine",
  "clean overcast window light with subtle specular water droplet highlights",
];

const SETTINGS = [
  "bright minimalist white marble bathroom vanity with subtle grey veining",
  "modern Scandinavian bathroom counter in warm pale oak with ceramic tray",
  "sunlit contemporary washbasin shelf with matte sage mosaic wall tiles",
  "clean architectural travertine stone sink ledge with brushed nickel faucet",
  "airy sunlit bath nook with terrazzo countertop and soft linen hand towel",
  "sleek spa-inspired bathroom counter in warm limestone and frosted glass",
  "fresh white porcelain vanity countertop with subtle eucalyptus stem out of focus",
  "minimalist matte slate bathroom tray beside clear glass cup and chrome mirror edge",
  "bright family bathroom shelf with clean organized ceramic holder and white tiles",
  "modern hotel-style quartz vanity top with crisp folded waffle-weave towel",
];

const PALETTES = [
  "crisp porcelain white, deep ocean navy, aqua teal accent, brushed chrome",
  "soft ice blue, pure white, warm pale oak, silver metallic",
  "mint eucalyptus green, off-white stone, charcoal matte, clear glass",
  "deep clinical slate, warm travertine beige, turquoise bristle accent, white",
  "pearl white, muted coastal blue, graphite grey, satin nickel",
  "sandstone cream, clean white ceramic, emerald mint accent, soft steel",
  "nordic sky blue, crisp alabaster, light ash wood, matte black",
  "seafoam tint, bright white marble, cobalt blue detail, polished chrome",
  "warm ivory terrazzo, deep marine blue, soft cyan, silver",
  "cool porcelain, pale sage tile, slate charcoal, crisp white",
];

function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function saveUsedPrompts(list) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(list, null, 2) + "\n", "utf8");
}

function countExistingImagesOnDisk() {
  if (!fs.existsSync(OUT_DIR)) return 0;
  return fs.readdirSync(OUT_DIR).filter((f) => f.endsWith(".webp")).length;
}

function buildUniquePromptParts(item, index, usedPrompts) {
  const usedSignatures = new Set(usedPrompts.map((u) => u.signature));
  let chosen = null;

  for (let offset = 0; offset < 200; offset++) {
    const aIdx = (index + offset) % CAMERA_ANGLES.length;
    const lIdx = (index * 3 + offset + 1) % LIGHTINGS.length;
    const sIdx = (index * 5 + offset + 2) % SETTINGS.length;
    const pIdx = (index * 7 + offset + 3) % PALETTES.length;
    const signature = `${aIdx}-${lIdx}-${sIdx}-${pIdx}`;
    if (!usedSignatures.has(signature) || offset === 199) {
      chosen = {
        angle: CAMERA_ANGLES[aIdx],
        lighting: LIGHTINGS[lIdx],
        setting: SETTINGS[sIdx],
        palette: PALETTES[pIdx],
        signature,
      };
      break;
    }
  }

  const subject = item.uniqueVisualBrief || item.title;
  const action =
    "authentically staged for realistic editorial dental hygiene and modern bathroom product photography";
  const prompt = `${subject}, ${chosen.angle}, set on a ${chosen.setting}, ${chosen.lighting}, color palette of ${chosen.palette}`;

  return {
    slug: item.slug,
    subject,
    action,
    setting: chosen.setting,
    lighting: chosen.lighting,
    palette: chosen.palette,
    angle: chosen.angle,
    signature: chosen.signature,
    prompt,
  };
}

async function optimizeWebpUnder100KB(buffer) {
  let width = 840;
  let quality = 74;
  let out = await sharp(buffer)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality, effort: 6 })
    .toBuffer();

  while (out.length >= MAX_BYTES && quality > 24) {
    quality -= 8;
    if (quality <= 46 && width > 680) width = 680;
    out = await sharp(buffer)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality, effort: 6 })
      .toBuffer();
  }
  if (out.length >= MAX_BYTES) {
    out = await sharp(buffer)
      .resize({ width: 600, withoutEnlargement: true })
      .webp({ quality: 28, effort: 6 })
      .toBuffer();
  }
  const meta = await sharp(out).metadata();
  return { buffer: out, width: meta.width || width, height: meta.height || 560 };
}

async function generateOne(item, index, usedPrompts) {
  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  if (fs.existsSync(outPath) && fs.statSync(outPath).size < MAX_BYTES) {
    console.log(`SKIP (exists < 100 KB): ${item.slug}.webp`);
    return true;
  }

  const existingCount = countExistingImagesOnDisk();
  if (existingCount >= MAX_TOTAL_IMAGES) {
    throw new Error(
      `HARD CEILING REACHED: ${existingCount}/${MAX_TOTAL_IMAGES} images already exist on disk. Refusing further API calls.`
    );
  }

  const spec = buildUniquePromptParts(item, index, usedPrompts);
  console.log(`Generating [${existingCount + 1}/${MAX_TOTAL_IMAGES}]: ${item.slug}...`);

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-qcu-token": TOKEN,
    },
    body: JSON.stringify({
      slug: item.slug,
      prompt: spec.prompt,
      size: "landscape",
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.ok || !data?.b64_json) {
    throw new Error(`Image API error for ${item.slug} (HTTP ${res.status}): ${JSON.stringify(data)}`);
  }

  const rawBuf = Buffer.from(data.b64_json, "base64");
  const { buffer, width, height } = await optimizeWebpUnder100KB(rawBuf);
  if (buffer.length >= MAX_BYTES) {
    throw new Error(`Compressed image ${item.slug} still >= 100 KB (${buffer.length} bytes)`);
  }

  fs.writeFileSync(outPath, buffer);
  console.log(`SAVED ${item.slug}.webp (${(buffer.length / 1024).toFixed(1)} KB, ${width}x${height})`);

  const filtered = usedPrompts.filter((u) => u.slug !== item.slug);
  filtered.push({
    ...spec,
    model: "gpt-image-2.5-flare",
    quality: "low",
    bytes: buffer.length,
    width,
    height,
    createdAt: new Date().toISOString(),
  });
  usedPrompts.length = 0;
  usedPrompts.push(...filtered);
  saveUsedPrompts(usedPrompts);

  // Sync article JSON if already written on disk
  const artFile = path.join(ARTICLES_DIR, `${item.slug}.json`);
  if (fs.existsSync(artFile)) {
    const art = JSON.parse(fs.readFileSync(artFile, "utf8"));
    art.image = `/images/articles/${item.slug}.webp`;
    art.imageWidth = width;
    art.imageHeight = height;
    art.imageAlt = art.imageAlt || item.title;
    fs.writeFileSync(artFile, JSON.stringify(art, null, 2) + "\n", "utf8");
  }
  return true;
}

async function main() {
  const plan = JSON.parse(fs.readFileSync(SEO_PLAN_PATH, "utf8"));
  const requested = process.argv.slice(2).filter((a) => !a.startsWith("--"));

  const eligible = plan.filter((p) => p.type === "transactional" && p.requiresImage === true);
  if (eligible.length > MAX_TOTAL_IMAGES) {
    throw new Error(`Plan has ${eligible.length} requiresImage=true items > MAX_TOTAL_IMAGES=${MAX_TOTAL_IMAGES}`);
  }

  const targets =
    requested.length > 0 ? eligible.filter((e) => requested.includes(e.slug)) : eligible;

  const usedPrompts = loadUsedPrompts();
  for (let i = 0; i < targets.length; i++) {
    await generateOne(targets[i], eligible.indexOf(targets[i]), usedPrompts);
  }

  console.log(
    `Done. Total verified .webp images on disk: ${countExistingImagesOnDisk()}/${MAX_TOTAL_IMAGES}.`
  );
}

main().catch((err) => {
  console.error("IMAGE PIPELINE ERROR:", err.message || err);
  process.exit(1);
});
