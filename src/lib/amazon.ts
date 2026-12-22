export const AMAZON_TAG_US = "charlielingan-20";
export const AMAZON_TAG_ES = "charlielingan-21";

export type AmazonStoreRegion = "ES" | "US";

export interface AmazonLinkSpec {
  asinES?: string;
  asinUS?: string;
  queryES: string;
  queryUS: string;
}

export interface AmazonProductRecommendation extends AmazonLinkSpec {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  features: string[];
  ctaLabel: string;
}

const STORAGE_KEY = "qcu_amazon_region";

/**
 * Generates an official Amazon Affiliate URL with automatic region support:
 * - Spain / Europe (ES): amazon.es with tag=charlielingan-21
 * - USA & Latin America (US): amazon.com with tag=charlielingan-20
 */
export function buildAmazonUrl(
  product: AmazonLinkSpec,
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    if (product.asinES) {
      return `https://www.amazon.es/dp/${product.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    return `https://www.amazon.es/s?k=${encodeURIComponent(product.queryES)}&tag=${AMAZON_TAG_ES}`;
  }
  if (product.asinUS) {
    return `https://www.amazon.com/dp/${product.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  return `https://www.amazon.com/s?k=${encodeURIComponent(product.queryUS)}&tag=${AMAZON_TAG_US}`;
}

export function saveUserAmazonRegion(region: AmazonStoreRegion): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, region);
  } catch {
    // ignore storage limits
  }
}

export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") {
    return "ES";
  }
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "ES" || saved === "US") return saved;
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();
    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      tz.startsWith("Europe/") ||
      lang === "es-es"
    ) {
      return "ES";
    }
    return "US";
  } catch {
    return "ES";
  }
}

export const FEATURED_AMAZON_CATALOG: Record<string, AmazonProductRecommendation> = {
  "cabezales-oral-b": {
    id: "oral-b-crossaction-pack-xxl",
    badge: "🦷 Pack Ahorro #1 Oral-B Estándar",
    title: "Oral-B CrossAction CleanMaximiser (EB50) — Pack Original de 8 a 10 Cabezales",
    subtitle:
      "Compatible con Vitality, Pro 1/2/3, Smart y Genius (no válido para iO ni Pulsonic). Filamentos en ángulo de 16° que viran de verde a amarillo al perder eficacia.",
    features: [
      "Encaje original Braun con eje rotatorio estable y mínima holgura mecánica",
      "Tecnología CleanMaximiser que avisa visualmente a los 3 meses de uso",
      "Ahorro superior al 35% por cabezal frente a blísters pequeños de 2 o 4 unidades",
    ],
    queryES: "Oral-B CrossAction CleanMaximiser cabezales originales pack 10",
    queryUS: "Oral-B CrossAction Replacement Brush Heads CleanMaximiser pack",
    ctaLabel: "Ver pack ahorro en Amazon",
  },
  "cabezales-sonicare-y-otras-marcas": {
    id: "philips-sonicare-c2-hx9024",
    badge: "✨ Referencia Sónica Click-On",
    title: "Philips Sonicare C2 Optimal Plaque Defense (HX9024) — Pack Original con Chip BrushSync",
    subtitle:
      "Compatible con toda la gama Click-On moderna (2100, 3100, ProtectiveClean 4300/6100, DiamondClean 9000 y 9900 Prestige). Reconocimiento automático NFC.",
    features: [
      "Chip BrushSync integrado que selecciona modo de limpieza y contabiliza desgaste",
      "Cerdas densas de corte cóncavo que eliminan hasta 7× más placa que un manual",
      "Disponible en versión blanca y negra en packs ahorro de 4 u 8 unidades",
    ],
    queryES: "Philips Sonicare C2 Optimal Plaque Defense HX9024 cabezales originales",
    queryUS: "Philips Sonicare C2 Optimal Plaque Control HX9024 Brush Heads",
    ctaLabel: "Ver precio en Amazon",
  },
  "cepillos-electricos": {
    id: "oral-b-pro-3-3500",
    badge: "🏆 Mejor Equilibrio Calidad-Precio",
    title: "Oral-B Pro 3 3000 / 3500 — Sensor de Presión 360° y Batería de Litio",
    subtitle:
      "El cepillo eléctrico más recomendable por coste total a 3 años: usa cabezales estándar económicos (EB50/EB60), incorpora batería Ion-Litio de 2 semanas y aviso rojo de sobrepresión.",
    features: [
      "Tecnología 3D oscilante-rotatoria-pulsátil con 3 modos (Limpieza, Sensible, Blanqueamiento)",
      "Sensor óptico 360° que frena las pulsaciones automáticamente si aprietas demasiado",
      "Compatible con el catálogo completo de cabezales Oral-B estándar y cargador Braun 3757",
    ],
    queryES: "Oral-B Pro 3 3500 cepillo de dientes electrico",
    queryUS: "Oral-B Pro 3000 3500 Electric Toothbrush",
    ctaLabel: "Ver oferta en Amazon",
  },
  "irrigadores-bucales-y-boquillas": {
    id: "waterpik-wp-660-aquarius",
    badge: "💧 Estándar Clínico de Sobremesa",
    title: "Waterpik Ultra Professional WP-660EU / Aquarius — 10 Niveles de Presión (10–100 PSI)",
    subtitle:
      "El irrigador bucal de referencia para ortodoncia, implantes, coronas y encías inflamadas. Depósito de 650 ml con 90 segundos de autonomía y 7 boquillas especializadas.",
    features: [
      "Modulación de pulsos de 1.400 impulsos/minuto con modo Limpieza e Hidromasaje",
      "Incluye boquillas estándar JT-100E, ortodóntica OD-100E, Plaque Seeker PS-100E y cepillo",
      "Interruptor de pausa directo en el mango y temporizador pautado de 30 y 60 segundos",
    ],
    queryES: "Waterpik Ultra Professional WP-660EU irrigador bucal",
    queryUS: "Waterpik Aquarius Water Flosser WP-660",
    ctaLabel: "Ver precio en Amazon",
  },
  "cargadores-estuches-y-accesorios": {
    id: "braun-oral-b-3757-charger",
    badge: "🔌 Repuesto Inductivo Original",
    title: "Cargador Original Braun Oral-B Tipo 3757 + Estuche Rígido de Viaje",
    subtitle:
      "Base inductiva sellada resistente al agua (IP67) compatible con Oral-B Vitality, Pro 1/2/3, Smart, Genius, Kids y también Oral-B iO 2, 3, 4, 5 y 6 (no válido para iO 7–10).",
    features: [
      "Aislamiento completo sellado seguro en entornos húmedos de lavabo",
      "Compatible con la gran mayoría de mangos Oral-B de eje hueco inferior",
      "Atención al voltaje: elige versión europea 220-240V en Amazon.es o 110-120V/USB en Amazon.com",
    ],
    queryES: "Cargador original Oral-B Braun 3757",
    queryUS: "Oral-B Braun 3757 Replacement Charger",
    ctaLabel: "Ver cargador en Amazon",
  },
  "higiene-interdental-y-cuidado-dental": {
    id: "tepe-interdental-pack-surtido",
    badge: "🪥 Kit Interdental Calibrado ISO",
    title: "TePe Cepillos Interdentales Pack Surtido (0,4 mm a 1,1 mm) — Alambre Recubierto",
    subtitle:
      "El set ideal para descubrir tu calibre exacto según la norma ISO 16409 sin dañar la encía ni rayar implantes de titanio o brackets.",
    features: [
      "Incluye los calibres más habituales del código de colores (rosa 0,4 mm hasta negro 1,1 mm)",
      "Alambre recubierto de plástico suave que evita calambres metálicos y protege coronas",
      "Complemento imprescindible junto al cepillo eléctrico y el irrigador nocturno",
    ],
    queryES: "TePe cepillos interdentales pack surtido originales",
    queryUS: "TePe Interdental Brushes Mixed Pack",
    ctaLabel: "Ver pack en Amazon",
  },
};
