export const SITE_DOMAIN = "QueCabezalUso.com";
export const SITE_NAME = "Qué Cabezal Uso";
export const SITE_URL = "https://quecabezaluso.com";
export const SITE_TAGLINE =
  "Guía de Compatibilidad de Cabezales, Cepillos Eléctricos, Irrigadores Bucales y Recambios en Español";
export const LAUNCH_DATE_ISO = "2026-12-21";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";
export const ITEMS_PER_HUB_PAGE = 24;

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  address: "Lima, Peru",
  email: "info@charlielingan.com",
};

export interface ClusterConfig {
  id: string;
  name: string;
  shortName: string;
  badge: string;
  icon: string;
  description: string;
  metaDescription: string;
  heroIntro: string;
  pillarHighlights: string[];
}

export const CLUSTERS: ClusterConfig[] = [
  {
    id: "cabezales-oral-b",
    name: "Cabezales y Recambios Oral-B (Estándar, iO, Pulsonic y Compatibles)",
    shortName: "Cabezales Oral-B",
    badge: "CrossAction · Sensi UltraThin · iO · EB50/EB60",
    icon: "🦷",
    description:
      "Tablas de compatibilidad exacta para mangos Oral-B Vitality, Pro 1/2/3, Smart, Genius e iO (2 a 10), análisis de cabezales CrossAction, Sensi UltraThin, 3D White, FlossAction, iO Ultimate Clean, Gentle Care y mejores compatibles en Amazon.",
    metaDescription:
      "Qué cabezal Oral-B sirve para tu cepillo eléctrico: compatibilidad estándar vs iO vs Pulsonic, análisis de CrossAction, Sensi UltraThin, iO Ultimate Clean y packs ahorro.",
    heroIntro:
      "Confirmar si tu mango usa eje rotatorio clásico o acople magnético iO evita comprar recambios incompatibles y te ahorra decenas de euros al año en packs XXL.",
    pillarHighlights: [
      "Compatibilidad exacta por código Type en la base del mango (3709, 3756, 3758, 3767)",
      "Diferencias reales entre CrossAction, Sensi UltraThin, 3D White, FlossAction e iO",
      "Originales CleanMaximiser frente a cabezales compatibles vikicon y Demirdental",
    ],
  },
  {
    id: "cabezales-sonicare-y-otras-marcas",
    name: "Cabezales Philips Sonicare, Xiaomi, Oclean, Cecotec y Sónicos",
    shortName: "Sonicare y Sónicos",
    badge: "C1 · C2 · C3 · W2 · G3 · A3 · BrushSync",
    icon: "✨",
    description:
      "Guía completa de recambios Click-On Philips Sonicare con chip NFC BrushSync (C2, C3, W2, G3, A3, S Sensitive y Kids), Philips One y cabezales compatibles para Xiaomi T100/T300/T500/T700, Oclean, Cecotec Bamba, Bitvae y Curaprox.",
    metaDescription:
      "Guía de cabezales Philips Sonicare (C2, C3, W2, G3, A3), Xiaomi, Oclean, Cecotec y Bitvae: compatibilidad Click-On, chip BrushSync y mejores recambios en Amazon.",
    heroIntro:
      "Descifra las letras C, W, G, A y S de Philips Sonicare, la holgura funcional de 1 mm y las equivalencias exactas de recambios sónicos Xiaomi, Oclean y Bitvae.",
    pillarHighlights: [
      "Comparativas C2 vs C3 vs A3 All-in-One y W2 Optimal White vs G3 Gum Care",
      "Compatibilidad cruzada Xiaomi T100/T300/T500/T700, Oclean P1/P3 y FairyWill/Bitvae",
      "Chip NFC BrushSync original frente a cabezales compatibles económicos",
    ],
  },
  {
    id: "cepillos-electricos",
    name: "Cepillos de Dientes Eléctricos (Rotatorios, Magnéticos iO y Sónicos)",
    shortName: "Cepillos Eléctricos",
    badge: "Oral-B iO/Pro · Philips Sonicare · Oclean · Xiaomi",
    icon: "⚡",
    description:
      "Análisis técnicos, rankings calidad-precio y duelos cara a cara de cepillos eléctricos Oral-B (Vitality Pro, Pro 3, iO 2 a 10), Philips Sonicare (3100, ProtectiveClean 4300/6100, DiamondClean 9000, 9900 Prestige), Oclean, Xiaomi, Bitvae e infantiles.",
    metaDescription:
      "Mejores cepillos de dientes eléctricos en Amazon: comparativas Oral-B Pro 3 e iO vs Philips Sonicare, Oclean y Xiaomi, con coste real de recambios y guías de técnica.",
    heroIntro:
      "Evaluamos tecnología de limpieza (2D, 3D, microvibración magnética iO y barrido sónico), sensor de presión en gramos, batería real y coste anual de cabezales.",
    pillarHighlights: [
      "Duelos Oral-B vs Philips Sonicare, Pro 3 vs iO 3 y ProtectiveClean 4300 vs Pro 3",
      "Modelos específicos para encías sensibles, brackets, implantes y niños 3–12 años",
      "Cálculo real del coste total a 3 años sumando mango y recambios originales",
    ],
  },
  {
    id: "irrigadores-bucales-y-boquillas",
    name: "Irrigadores Bucales y Boquillas de Recambio (Sobremesa y Portátiles)",
    shortName: "Irrigadores y Boquillas",
    badge: "Waterpik · Oral-B OxyJet · Panasonic · Bitvae",
    icon: "💧",
    description:
      "Comparativas de irrigadores dentales de sobremesa e inalámbricos (Waterpik WP-660, WP-100, WP-560, Oral-B OxyJet MD20, AquaCare, Philips Power Flosser, Panasonic EW1211/EW1511, Xiaomi, Cecotec, Bitvae, Coslus) y mapa exacto de boquillas.",
    metaDescription:
      "Mejores irrigadores bucales y boquillas de recambio Waterpik (JT-100E, OD-100E, PS-100E), Oral-B OxyJet, Panasonic, Philips y Bitvae, más guías de presión PSI y descalcificación.",
    heroIntro:
      "Comparamos presión real en PSI, capacidad de depósito, compatibilidad de boquillas (estándar, ortodóntica, Plaque Seeker, Pik Pocket) y mantenimiento antical.",
    pillarHighlights: [
      "Waterpik WP-660 Aquarius vs Oral-B OxyJet MD20 y sobremesa vs portátil",
      "Mapa de boquillas Waterpik JT-100E, OD-100E, PS-100E, PP-100E y Oral-B ED17/ED15",
      "Guías de descalcificación con vinagre, purgado de bomba y uso con brackets/implantes",
    ],
  },
  {
    id: "cargadores-estuches-y-accesorios",
    name: "Cargadores, Estuches de Viaje, Esterilizadores UV y Soportes",
    shortName: "Cargadores y Estuches",
    badge: "Braun 3757 · iO 3768 · Sonicare HX6100 · UV-C",
    icon: "🔌",
    description:
      "Compatibilidad exacta de cargadores inductivos y magnéticos (Braun Oral-B Tipo 3757 vs Base Magnética iO Tipo 3768, Philips Sonicare HX6100), voltajes 110V/220V para viajar, estuches rígidos y con carga USB, esterilizadores UV-C y mangueras de repuesto.",
    metaDescription:
      "Qué cargador o estuche sirve para tu cepillo eléctrico Oral-B (3757 vs 3768), Philips Sonicare HX6100 o irrigador Waterpik: voltaje 110V/220V, soportes y esterilizadores UV.",
    heroIntro:
      "Evita quemar la base inductiva al viajar entre España y América y confirma si tu Oral-B iO carga en base clásica 3757 (iO 2–6) o requiere disco magnético 3768 (iO 7–10).",
    pillarHighlights: [
      "Compatibilidad exacta Braun 3757 (Vitality/Pro/iO 2–6) vs 3768 (iO 7–10)",
      "Estuches de viaje rígidos, Smart Travel Case USB y soportes higiénicos ventilados",
      "Repuestos originales de manguera y mango Waterpik WP-100/WP-660 y normativa de avión",
    ],
  },
  {
    id: "higiene-interdental-y-cuidado-dental",
    name: "Higiene Interdental, Raspadores Linguales, Férulas y Pastas RDA",
    shortName: "Interdental y Cuidado",
    badge: "TePe ISO · Interprox · Ultrasonidos · Bajo RDA",
    icon: "🪥",
    description:
      "Complementos clínicos para tu rutina con cepillo eléctrico: cepillos interdentales calibrados TePe e Interprox Plus (código ISO 16409), raspadores linguales de acero quirúrgico, limpiadores ultrasónicos 45 kHz para férulas/Invisalign, reveladores de placa y pastas de bajo RDA.",
    metaDescription:
      "Guía de cepillos interdentales TePe e Interprox (calibres ISO), raspadores linguales, limpiadores ultrasónicos para férulas, reveladores de placa y pastas de bajo RDA para cepillo eléctrico.",
    heroIntro:
      "Completa el 40% de superficie interdental y lingual que ningún cepillo alcanza solo, protegiendo tu esmalte con pastas de abrasividad RDA controlada.",
    pillarHighlights: [
      "Código de colores ISO 16409 (0,4 mm a 1,1 mm) en TePe e Interprox Plus",
      "Limpiadores ultrasónicos 45 kHz para férulas de descarga Michigan y alineadores",
      "Abrasividad RDA recomendada para cepillos eléctricos y orden óptimo de rutina nocturna",
    ],
  },
];

export function getClusterById(id: string): ClusterConfig | undefined {
  return CLUSTERS.find((c) => c.id === id);
}
